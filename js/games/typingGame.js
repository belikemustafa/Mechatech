import { TYPING_SNIPPETS } from '../data/typingData.js';
import { LANGUAGE_MAP } from '../data/languages.js';
import { tokenizeCode, escapeHtml } from '../highlight.js';
import { filterPool, pickNextItem } from '../utils.js';
import { sound } from '../sound.js';
import { fx } from '../fx.js';

const SENTINEL = '\u200B';
const SYMBOL_KEYS = ['{', '}', '(', ')', '[', ']', ';', ':', '=', '=>', '!=', '"', "'", 'Tab'];

/**
 * Code Type Sprint — 60 FPS code typing studio with timer modes, WPM, accuracy, mistakes,
 * mobile-safe hidden input bridge, mobile symbol dock, and live canvas WPM sparkline.
 */
export class TypingGame {
  constructor(app) {
    this.app = app;
    this.container = null;
    this.timerMode = '60'; // '30' | '60' | 'race'
    this.autoIndent = true;
    this.recentIds = [];

    // Session state
    this.snippet = null;
    this.targetChars = [];
    this.typed = []; // array of { char, correct }
    this.charEls = [];
    this.cursor = 0;

    this.started = false;
    this.finished = false;
    this.startTime = 0;
    this.rafId = null;

    // Cumulative stats (supports chaining snippets in 30s / 60s modes)
    this.totalKeystrokes = 0;
    this.totalCorrect = 0;
    this.totalMistakes = 0;
    this.snippetsCompleted = 0;
    this.wpmSamples = [];
    this.lastSampleSec = 0;

    this.els = {};
    this.boundKeydown = this.onGlobalKeydown.bind(this);
  }

  mount(container) {
    this.container = container;
    this.renderShell();
    this.loadNewSnippet(true);
    window.addEventListener('keydown', this.boundKeydown);
  }

  unmount() {
    this.stopLoop();
    window.removeEventListener('keydown', this.boundKeydown);
    this.container = null;
  }

  onConfigChange() {
    this.loadNewSnippet(true);
  }

  renderShell() {
    this.container.innerHTML = `
      <div class="typing-controls">
        <div class="seg-group" role="group" aria-label="Timer Mode">
          <button class="seg-btn ${this.timerMode === '30' ? 'active' : ''}" data-tmode="30" type="button">30s</button>
          <button class="seg-btn ${this.timerMode === '60' ? 'active' : ''}" data-tmode="60" type="button">60s</button>
          <button class="seg-btn ${this.timerMode === 'race' ? 'active' : ''}" data-tmode="race" type="button">Snippet Race</button>
        </div>
        <div class="typing-actions">
          <button id="tp-indent-btn" class="chip-toggle ${this.autoIndent ? 'active' : ''}" type="button" title="Auto-indent after Enter">
            Auto-Indent: ${this.autoIndent ? 'ON' : 'OFF'}
          </button>
          <button id="tp-new-btn" class="btn btn-ghost btn-sm" type="button" title="Load a new snippet">New Snippet ↻</button>
        </div>
      </div>

      <div class="metrics-bar" aria-live="polite">
        <div class="metric-tile">
          <span class="metric-label">WPM</span>
          <span id="tp-wpm" class="metric-value accent">0</span>
        </div>
        <div class="metric-tile">
          <span class="metric-label">ACCURACY</span>
          <span id="tp-acc" class="metric-value">100%</span>
        </div>
        <div class="metric-tile">
          <span class="metric-label">MISTAKES</span>
          <span id="tp-mistakes" class="metric-value bad">0</span>
        </div>
        <div class="metric-tile">
          <span class="metric-label" id="tp-time-label">TIME</span>
          <span id="tp-time" class="metric-value">60.0s</span>
        </div>
      </div>

      <div class="progress-track" aria-hidden="true">
        <div id="tp-progress" class="progress-fill"></div>
      </div>

      <div id="tp-editor-wrap" class="editor-shell">
        <div class="editor-topbar">
          <div class="editor-meta">
            <span id="tp-lang-badge" class="lang-pill">JS</span>
            <span id="tp-title" class="editor-title">Loading...</span>
          </div>
          <span id="tp-focus-hint" class="focus-hint">Tap code or start typing</span>
        </div>

        <div id="tp-stage" class="typing-stage" tabindex="0" role="region" aria-label="Code typing area">
          <div id="tp-caret" class="typing-caret" aria-hidden="true"></div>
          <pre id="tp-code" class="typing-code"></pre>
          <textarea
            id="tp-input"
            class="typing-hidden-input"
            autocapitalize="off"
            autocorrect="off"
            autocomplete="off"
            spellcheck="false"
            inputmode="text"
            enterkeyhint="enter"
            aria-label="Type the code shown above"
          ></textarea>
        </div>

        <div id="tp-symbol-dock" class="symbol-dock" aria-label="Quick code symbols">
          ${SYMBOL_KEYS.map(
            (sym) =>
              `<button class="sym-key" type="button" data-sym="${escapeHtml(sym)}">${escapeHtml(sym)}</button>`
          ).join('')}
        </div>
      </div>

      <section id="tp-results" class="results-panel hidden" aria-live="polite">
        <div class="results-header">
          <div>
            <span class="results-kicker" id="tp-res-meta">COMPLETED</span>
            <h3 class="results-title">Session Telemetry</h3>
          </div>
          <span id="tp-pb-badge" class="pb-badge hidden">NEW BEST WPM</span>
        </div>

        <div class="results-grid">
          <div class="res-stat primary">
            <span class="res-label">Net WPM</span>
            <span id="res-wpm" class="res-val">0</span>
          </div>
          <div class="res-stat">
            <span class="res-label">Accuracy</span>
            <span id="res-acc" class="res-val">100%</span>
          </div>
          <div class="res-stat">
            <span class="res-label">Mistakes</span>
            <span id="res-mistakes" class="res-val bad">0</span>
          </div>
          <div class="res-stat">
            <span class="res-label">Raw WPM</span>
            <span id="res-raw" class="res-val">0</span>
          </div>
          <div class="res-stat">
            <span class="res-label">Characters</span>
            <span id="res-chars" class="res-val">0</span>
          </div>
          <div class="res-stat">
            <span class="res-label">Time</span>
            <span id="res-time" class="res-val">0s</span>
          </div>
        </div>

        <div class="chart-wrap">
          <span class="chart-caption">WPM Pace Over Time</span>
          <canvas id="tp-chart" class="wpm-canvas" height="110"></canvas>
        </div>

        <div class="results-actions">
          <button id="tp-retry-btn" class="btn btn-primary" type="button">Retry Same Snippet ↻</button>
          <button id="tp-next-btn" class="btn btn-secondary" type="button">Next Snippet →</button>
        </div>
      </section>
    `;

    this.els = {
      wpm: this.container.querySelector('#tp-wpm'),
      acc: this.container.querySelector('#tp-acc'),
      mistakes: this.container.querySelector('#tp-mistakes'),
      time: this.container.querySelector('#tp-time'),
      timeLabel: this.container.querySelector('#tp-time-label'),
      progress: this.container.querySelector('#tp-progress'),
      langBadge: this.container.querySelector('#tp-lang-badge'),
      title: this.container.querySelector('#tp-title'),
      focusHint: this.container.querySelector('#tp-focus-hint'),
      stage: this.container.querySelector('#tp-stage'),
      caret: this.container.querySelector('#tp-caret'),
      code: this.container.querySelector('#tp-code'),
      input: this.container.querySelector('#tp-input'),
      editorWrap: this.container.querySelector('#tp-editor-wrap'),
      results: this.container.querySelector('#tp-results'),
      indentBtn: this.container.querySelector('#tp-indent-btn'),
      newBtn: this.container.querySelector('#tp-new-btn'),
      retryBtn: this.container.querySelector('#tp-retry-btn'),
      nextBtn: this.container.querySelector('#tp-next-btn'),
      symbolDock: this.container.querySelector('#tp-symbol-dock'),
      chart: this.container.querySelector('#tp-chart'),
      pbBadge: this.container.querySelector('#tp-pb-badge'),
      resMeta: this.container.querySelector('#tp-res-meta'),
      resWpm: this.container.querySelector('#res-wpm'),
      resAcc: this.container.querySelector('#res-acc'),
      resMistakes: this.container.querySelector('#res-mistakes'),
      resRaw: this.container.querySelector('#res-raw'),
      resChars: this.container.querySelector('#res-chars'),
      resTime: this.container.querySelector('#res-time'),
    };

    // Timer mode buttons
    this.container.querySelectorAll('[data-tmode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.timerMode = btn.dataset.tmode;
        this.container.querySelectorAll('[data-tmode]').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
        this.loadNewSnippet(true);
      });
    });

    this.els.indentBtn.addEventListener('click', () => {
      const wasFocused = document.activeElement === this.els.input;
      this.autoIndent = !this.autoIndent;
      this.els.indentBtn.classList.toggle('active', this.autoIndent);
      this.els.indentBtn.textContent = `Auto-Indent: ${this.autoIndent ? 'ON' : 'OFF'}`;
      if (wasFocused || !this.isTouchDevice()) {
        this.focusInput();
      }
    });

    this.els.newBtn.addEventListener('click', () => this.loadNewSnippet(true));
    this.els.retryBtn.addEventListener('click', () => this.resetCurrentSnippet());
    this.els.nextBtn.addEventListener('click', () => this.loadNewSnippet(true));

    // Focus input when clicking/tapping anywhere on stage
    this.els.stage.addEventListener('click', () => this.focusInput());
    this.els.input.addEventListener('focus', () => {
      this.els.stage.classList.add('focused');
      this.els.focusHint.textContent = this.started ? 'Live • Esc to reset' : 'Ready — type first character';
    });
    this.els.input.addEventListener('blur', () => {
      this.els.stage.classList.remove('focused');
      this.els.focusHint.textContent = 'Tap code to resume';
    });

    // Core cross-platform input handler (Desktop + iOS Safari + Android Gboard)
    this.els.input.addEventListener('input', () => this.onTextInput());
    this.els.input.addEventListener('keydown', (e) => this.onInputKeydown(e));

    // Mobile symbol dock (pointerdown + preventDefault keeps virtual keyboard open!)
    this.els.symbolDock.querySelectorAll('.sym-key').forEach((btn) => {
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (this.finished) return;
        this.focusInput();
        const sym = btn.dataset.sym;
        if (sym === 'Tab') {
          this.handleTab();
        } else {
          for (const ch of sym) this.handleChar(ch);
        }
      });
    });
  }

  isTouchDevice() {
    return !!(
      window.matchMedia?.('(pointer: coarse)').matches ||
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0
    );
  }

  focusInput() {
    if (!this.els.input || this.finished) return;
    this.els.input.value = SENTINEL;
    this.els.input.focus({ preventScroll: true });
    try {
      this.els.input.setSelectionRange(1, 1);
    } catch {}
  }

  onGlobalKeydown(e) {
    if (!this.container || this.finished) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      this.resetCurrentSnippet();
      return;
    }
    // If user starts typing on desktop without clicking stage first, focus automatically
    if (
      document.activeElement !== this.els.input &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      (e.key.length === 1 || e.key === 'Enter' || e.key === 'Tab') &&
      document.activeElement.tagName !== 'BUTTON'
    ) {
      this.focusInput();
    }
  }

  onInputKeydown(e) {
    if (this.finished) return;
    if (e.key === 'Tab') {
      e.preventDefault();
      this.handleTab();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      this.resetCurrentSnippet();
    }
  }

  onTextInput() {
    if (this.finished) {
      this.els.input.value = SENTINEL;
      return;
    }
    const raw = this.els.input.value;
    if (raw.length === 0) {
      this.handleBackspace();
    } else {
      const inserted = raw.startsWith(SENTINEL) ? raw.slice(1) : raw;
      for (let i = 0; i < inserted.length; i++) {
        const ch = inserted[i];
        if (ch === '\r') continue;
        this.handleChar(ch);
        if (this.finished) break;
      }
    }
    this.els.input.value = SENTINEL;
    try {
      this.els.input.setSelectionRange(1, 1);
    } catch {}
  }

  loadNewSnippet(resetSession = true) {
    const wasFocused = document.activeElement === this.els.input;
    const pool = filterPool(
      TYPING_SNIPPETS,
      this.app.state.languages,
      this.app.state.difficulty
    );
    const next = pickNextItem(pool, this.recentIds);
    if (!next) return;
    this.snippet = next;
    if (resetSession) {
      this.resetSessionCounters();
    }
    this.prepareSnippetDom();
    if (!resetSession || wasFocused || !this.isTouchDevice()) {
      this.focusInput();
    }
  }

  resetCurrentSnippet() {
    if (!this.snippet) return this.loadNewSnippet(true);
    const wasFocused = document.activeElement === this.els.input;
    this.resetSessionCounters();
    this.prepareSnippetDom();
    if (wasFocused || !this.isTouchDevice()) {
      this.focusInput();
    }
  }

  getEffectiveLimitSec() {
    if (!this.app.state.timerEnabled) return 0;
    if (this.timerMode === 'race') return 0;
    if (this.app.state.timerCustomSec > 0) return this.app.state.timerCustomSec;
    return Number(this.timerMode) || 60;
  }

  resetSessionCounters() {
    this.stopLoop();
    this.started = false;
    this.finished = false;
    this.startTime = 0;
    this.totalKeystrokes = 0;
    this.totalCorrect = 0;
    this.totalMistakes = 0;
    this.snippetsCompleted = 0;
    this.wpmSamples = [];
    this.lastSampleSec = 0;

    this.els.results.classList.add('hidden');
    this.els.editorWrap.classList.remove('hidden');
    this.els.wpm.textContent = '0';
    this.els.acc.textContent = '100%';
    this.els.mistakes.textContent = '0';

    const limitSec = this.getEffectiveLimitSec();
    if (limitSec <= 0) {
      this.els.timeLabel.textContent = this.app.state.timerEnabled ? 'ELAPSED' : 'UNTIMED';
      this.els.time.textContent = '0.0s';
      this.els.progress.style.transform = 'scaleX(0)';
    } else {
      this.els.timeLabel.textContent = 'TIME LEFT';
      this.els.time.textContent = `${limitSec.toFixed(1)}s`;
      this.els.progress.style.transform = 'scaleX(1)';
    }
  }

  prepareSnippetDom() {
    // Normalize tabs to 2 spaces so every char is seamlessly typeable on mobile & desktop
    const normalized = this.snippet.code.replace(/\t/g, '  ');
    const tokens = tokenizeCode(normalized, this.snippet.lang);

    this.targetChars = [];
    this.typed = [];
    this.charEls = [];
    this.cursor = 0;

    const langMeta = LANGUAGE_MAP[this.snippet.lang];
    this.app.setLangBadge(this.els.langBadge, this.snippet.lang);
    this.els.title.textContent = `${this.snippet.title}${langMeta ? langMeta.ext : ''}`;

    const frag = document.createDocumentFragment();
    for (let t = 0; t < tokens.length; t++) {
      const tok = tokens[t];
      for (let i = 0; i < tok.value.length; i++) {
        const ch = tok.value[i];
        this.targetChars.push(ch);
        const span = document.createElement('span');
        span.className = `ch tok-${tok.type}`;
        if (ch === '\n') {
          span.className += ' ch-nl';
          span.textContent = '↵\n';
        } else {
          span.textContent = ch;
        }
        this.charEls.push(span);
        frag.appendChild(span);
      }
    }

    this.els.code.innerHTML = '';
    this.els.code.appendChild(frag);
    this.els.stage.scrollTop = 0;
    this.els.stage.scrollLeft = 0;
    requestAnimationFrame(() => this.updateCaretPosition(false));
  }

  ensureStarted() {
    if (this.started) return;
    this.started = true;
    this.startTime = performance.now();
    this.els.focusHint.textContent = 'Live • Esc to reset';
    this.startLoop();
  }

  handleTab() {
    this.ensureStarted();
    // Consume up to 2 expected spaces (or next indent block)
    let consumed = 0;
    while (
      this.cursor < this.targetChars.length &&
      this.targetChars[this.cursor] === ' ' &&
      consumed < 2
    ) {
      this.handleChar(' ');
      consumed++;
    }
    if (consumed === 0) {
      this.handleChar(' ');
    }
  }

  handleChar(ch) {
    if (this.finished || this.cursor >= this.targetChars.length) return;
    this.ensureStarted();

    const expected = this.targetChars[this.cursor];
    const isCorrect = ch === expected;
    const span = this.charEls[this.cursor];

    this.totalKeystrokes++;
    if (isCorrect) {
      this.totalCorrect++;
      span.classList.add('ch-ok');
      span.classList.remove('ch-err');
      sound.keyClick((Math.random() - 0.5) * 60);
    } else {
      this.totalMistakes++;
      span.classList.add('ch-err');
      span.classList.remove('ch-ok');
      sound.keyError();
    }

    this.typed.push({ char: ch, correct: isCorrect });
    this.cursor++;

    // Auto-indent after a newline if enabled
    if (ch === '\n' && expected === '\n' && this.autoIndent) {
      while (
        this.cursor < this.targetChars.length &&
        this.targetChars[this.cursor] === ' '
      ) {
        const sp = this.charEls[this.cursor];
        sp.classList.add('ch-ok', 'ch-auto');
        this.typed.push({ char: ' ', correct: true, auto: true });
        this.totalCorrect++;
        this.totalKeystrokes++;
        this.cursor++;
      }
    }

    this.updateLiveReadouts();
    this.updateCaretPosition(true);

    // Check snippet completion
    if (this.cursor >= this.targetChars.length) {
      this.snippetsCompleted++;
      if (this.getEffectiveLimitSec() <= 0) {
        this.finishRun();
      } else {
        // In timed sprint mode, seamlessly load next snippet while timer continues!
        sound.success();
        this.loadNewSnippet(false);
      }
    }
  }

  handleBackspace() {
    if (this.finished || this.cursor === 0) return;

    // Pop any auto-indented spaces together so Backspace feels natural
    do {
      if (this.cursor === 0) break;
      this.cursor--;
      const prev = this.typed.pop();
      const span = this.charEls[this.cursor];
      span.classList.remove('ch-ok', 'ch-err', 'ch-auto');
      if (prev && prev.correct) {
        this.totalCorrect = Math.max(0, this.totalCorrect - 1);
      }
      if (!prev || !prev.auto) break;
    } while (this.cursor > 0);

    sound.keyClick(-100);
    this.updateLiveReadouts();
    this.updateCaretPosition(true);
  }

  updateCaretPosition(scrollIntoView) {
    if (!this.els.caret || this.charEls.length === 0) return;
    const idx = Math.min(this.cursor, this.charEls.length - 1);
    const el = this.charEls[idx];
    if (!el) return;

    const x = el.offsetLeft;
    const y = el.offsetTop;
    const h = el.offsetHeight || 22;

    this.els.caret.style.height = `${h}px`;
    this.els.caret.style.transform = `translate3d(${x}px, ${y}px, 0)`;

    if (scrollIntoView) {
      const stage = this.els.stage;
      const top = y - stage.scrollTop;
      const bottom = top + h;
      if (bottom > stage.clientHeight - 36) {
        stage.scrollTop = Math.max(0, y - stage.clientHeight / 2);
      } else if (top < 24) {
        stage.scrollTop = Math.max(0, y - 32);
      }
      const left = x - stage.scrollLeft;
      if (left > stage.clientWidth - 28) {
        stage.scrollLeft = Math.max(0, x - stage.clientWidth * 0.65);
      } else if (left < 16) {
        stage.scrollLeft = Math.max(0, x - 24);
      }
    }
  }

  startLoop() {
    this.stopLoop();
    const limitSec = this.getEffectiveLimitSec();

    const frame = (now) => {
      if (!this.started || this.finished) return;
      const elapsedSec = (now - this.startTime) / 1000;

      if (limitSec > 0) {
        const remaining = Math.max(0, limitSec - elapsedSec);
        this.els.time.textContent = `${remaining.toFixed(1)}s`;
        this.els.progress.style.transform = `scaleX(${remaining / limitSec})`;
        if (remaining <= 0) {
          this.finishRun();
          return;
        }
      } else {
        this.els.time.textContent = `${elapsedSec.toFixed(1)}s`;
        const ratio = this.targetChars.length > 0 ? this.cursor / this.targetChars.length : 0;
        this.els.progress.style.transform = `scaleX(${ratio})`;
      }

      // Sample WPM every second for smooth sparkline
      const wholeSec = Math.floor(elapsedSec);
      if (wholeSec > this.lastSampleSec && elapsedSec >= 0.5) {
        this.lastSampleSec = wholeSec;
        const wpm = this.computeNetWpm(elapsedSec);
        this.wpmSamples.push(wpm);
        this.els.wpm.textContent = String(wpm);
      }

      this.rafId = requestAnimationFrame(frame);
    };
    this.rafId = requestAnimationFrame(frame);
  }

  stopLoop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  computeNetWpm(elapsedSec) {
    if (elapsedSec < 0.25) return 0;
    const mins = elapsedSec / 60;
    return Math.max(0, Math.round(this.totalCorrect / 5 / mins));
  }

  computeRawWpm(elapsedSec) {
    if (elapsedSec < 0.25) return 0;
    const mins = elapsedSec / 60;
    return Math.max(0, Math.round(this.totalKeystrokes / 5 / mins));
  }

  computeAccuracy() {
    if (this.totalKeystrokes === 0) return 100;
    const acc = ((this.totalKeystrokes - this.totalMistakes) / this.totalKeystrokes) * 100;
    return Math.max(0, Math.min(100, Math.round(acc)));
  }

  updateLiveReadouts() {
    const elapsedSec = this.started ? (performance.now() - this.startTime) / 1000 : 0;
    this.els.wpm.textContent = String(this.computeNetWpm(elapsedSec));
    this.els.acc.textContent = `${this.computeAccuracy()}%`;
    this.els.mistakes.textContent = String(this.totalMistakes);
  }

  finishRun() {
    if (this.finished) return;
    this.finished = true;
    this.stopLoop();
    this.els.input.blur();

    const limitSec = this.getEffectiveLimitSec();
    const elapsedSec = Math.max(0.5, (performance.now() - this.startTime) / 1000);
    const displayTime = limitSec <= 0 ? elapsedSec : Math.min(limitSec, elapsedSec);
    const netWpm = this.computeNetWpm(displayTime);
    const rawWpm = this.computeRawWpm(displayTime);
    const acc = this.computeAccuracy();

    if (this.wpmSamples.length === 0 || this.wpmSamples[this.wpmSamples.length - 1] !== netWpm) {
      this.wpmSamples.push(netWpm);
    }

    sound.success();
    fx.celebrate();

    const isPb = this.app.recordTypingBest(netWpm);
    const points = Math.round(netWpm * (acc / 100) * 3);
    if (points > 0) this.app.addScore(points, true);

    const langMeta = LANGUAGE_MAP[this.snippet.lang];
    this.els.wpm.textContent = String(netWpm);
    this.els.acc.textContent = `${acc}%`;
    this.els.mistakes.textContent = String(this.totalMistakes);
    this.els.time.textContent = limitSec <= 0 ? `${displayTime.toFixed(1)}s` : '0.0s';
    this.els.progress.style.transform = limitSec <= 0 ? 'scaleX(1)' : 'scaleX(0)';

    const modeTag = limitSec <= 0 ? (this.app.state.timerEnabled ? 'SNIPPET RACE' : 'UNTIMED') : `${limitSec}S SPRINT`;
    this.els.resMeta.textContent = `${langMeta ? langMeta.name : this.snippet.lang} • ${this.app.state.difficulty.toUpperCase()} • ${modeTag}`;
    this.els.resWpm.textContent = String(netWpm);
    this.els.resAcc.textContent = `${acc}%`;
    this.els.resMistakes.textContent = String(this.totalMistakes);
    this.els.resRaw.textContent = String(rawWpm);
    this.els.resChars.textContent = `${this.totalCorrect}/${this.totalKeystrokes}`;
    this.els.resTime.textContent = `${displayTime.toFixed(1)}s`;
    this.els.pbBadge.classList.toggle('hidden', !isPb);

    this.els.editorWrap.classList.add('hidden');
    this.els.results.classList.remove('hidden');

    requestAnimationFrame(() => this.drawSparkline());
  }

  drawSparkline() {
    const canvas = this.els.chart;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(240, rect.width);
    const h = 110;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const samples = this.wpmSamples.length >= 2 ? this.wpmSamples : [0, this.wpmSamples[0] || 0];
    const maxVal = Math.max(40, ...samples) * 1.12;
    const padX = 12;
    const padY = 14;
    const plotW = w - padX * 2;
    const plotH = h - padY * 2;

    // Subtle horizontal guide lines
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 2; i++) {
      const y = padY + (plotH / 2) * i;
      ctx.beginPath();
      ctx.moveTo(padX, y);
      ctx.lineTo(w - padX, y);
      ctx.stroke();
    }

    const pts = samples.map((val, i) => ({
      x: padX + (i / (samples.length - 1)) * plotW,
      y: padY + plotH - (val / maxVal) * plotH,
    }));

    const accent =
      getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#f59e0b';

    // Fill area under line
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, h - padY);
    pts.forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.lineTo(pts[pts.length - 1].x, h - padY);
    ctx.closePath();
    ctx.fillStyle = accent;
    ctx.fill();
    ctx.restore();

    // Smooth theme-matched stroke
    ctx.beginPath();
    pts.forEach((p, idx) => (idx === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.25;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();

    // End dot
    const last = pts[pts.length - 1];
    ctx.beginPath();
    ctx.arc(last.x, last.y, 4, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();
  }
}
