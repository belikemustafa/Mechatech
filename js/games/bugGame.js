import { BUGS_DATA } from '../data/bugsData.js';
import { LANGUAGE_MAP } from '../data/languages.js';
import { highlightCode, escapeHtml } from '../highlight.js';
import { filterPool, pickNextItem, FrameTimer, formatSeconds } from '../utils.js';
import { sound } from '../sound.js';

const TIME_BY_DIFF = { easy: 0, medium: 28, hard: 16 };
const PTS_BY_DIFF = { easy: 100, medium: 150, hard: 220 };

export class BugGame {
  constructor(app) {
    this.app = app;
    this.container = null;
    this.recentIds = [];
    this.current = null;
    this.answered = false;
    this.round = 0;
    this.hits = 0;
    this.timer = null;
    this.boundKey = this.onKeydown.bind(this);
  }

  mount(container) {
    this.container = container;
    this.renderShell();
    this.nextRound();
    window.addEventListener('keydown', this.boundKey);
  }

  unmount() {
    if (this.timer) this.timer.stop();
    window.removeEventListener('keydown', this.boundKey);
    this.container = null;
  }

  onConfigChange() {
    this.nextRound();
  }

  renderShell() {
    this.container.innerHTML = `
      <div class="round-bar">
        <div class="round-meta">
          <span id="bg-lang" class="lang-pill">JS</span>
          <span id="bg-prompt" class="round-prompt">Tap the exact line containing the bug.</span>
        </div>
        <div class="round-right">
          <span id="bg-ratio" class="stat-chip">0/0</span>
          <span id="bg-timer" class="timer-chip">Untimed</span>
        </div>
      </div>

      <div class="progress-track" aria-hidden="true">
        <div id="bg-progress" class="progress-fill"></div>
      </div>

      <div class="editor-shell">
        <div class="editor-topbar">
          <span id="bg-title" class="editor-title">Bug Snippet</span>
          <span class="focus-hint">Tap a line to flag bug</span>
        </div>
        <div id="bg-lines" class="bug-lines" role="list"></div>
      </div>

      <div id="bg-feedback" class="feedback-card hidden" aria-live="polite"></div>

      <div class="round-footer">
        <button id="bg-next" class="btn btn-primary full-width hidden" type="button">Next Bug →</button>
      </div>
    `;

    this.els = {
      lang: this.container.querySelector('#bg-lang'),
      prompt: this.container.querySelector('#bg-prompt'),
      ratio: this.container.querySelector('#bg-ratio'),
      timer: this.container.querySelector('#bg-timer'),
      progress: this.container.querySelector('#bg-progress'),
      title: this.container.querySelector('#bg-title'),
      lines: this.container.querySelector('#bg-lines'),
      feedback: this.container.querySelector('#bg-feedback'),
      next: this.container.querySelector('#bg-next'),
    };

    this.els.next.addEventListener('click', () => this.nextRound());
  }

  onKeydown(e) {
    if (!this.container) return;
    if (this.answered && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      this.nextRound();
    }
  }

  nextRound() {
    if (this.timer) this.timer.stop();
    this.answered = false;
    const diff = this.app.state.difficulty;
    const pool = filterPool(BUGS_DATA, this.app.state.languages, diff);
    this.current = pickNextItem(pool, this.recentIds);
    if (!this.current) return;

    const langMeta = LANGUAGE_MAP[this.current.lang];
    this.app.setLangBadge(this.els.lang, this.current.lang);
    this.els.title.textContent = `${this.current.title}${langMeta ? langMeta.ext : ''}`;
    this.els.feedback.classList.add('hidden');
    this.els.next.classList.add('hidden');
    this.els.ratio.textContent = `${this.hits}/${this.round}`;

    this.els.lines.innerHTML = this.current.lines
      .map((line, idx) => {
        const lineNum = idx + 1;
        return `
          <button class="code-line-btn" type="button" data-line="${lineNum}" role="listitem">
            <span class="line-no">${lineNum}</span>
            <code class="line-code">${highlightCode(line, this.current.lang)}</code>
          </button>
        `;
      })
      .join('');

    this.els.lines.querySelectorAll('.code-line-btn').forEach((btn) => {
      btn.addEventListener('click', () => this.selectLine(Number(btn.dataset.line)));
    });

    const sec = this.app.resolveRoundTime(TIME_BY_DIFF[diff] || 35);
    if (sec > 0) {
      this.els.timer.classList.remove('muted', 'danger');
      this.timer = new FrameTimer({
        durationSec: sec,
        onTick: (ratio, rem) => {
          this.els.progress.style.transform = `scaleX(${ratio})`;
          this.els.timer.textContent = formatSeconds(rem);
          this.els.timer.classList.toggle('danger', rem <= 5);
        },
        onExpire: () => this.selectLine(-1),
      });
      this.timer.start();
    } else {
      this.els.timer.textContent = 'Timer Off';
      this.els.timer.classList.remove('danger');
      this.els.timer.classList.add('muted');
      this.els.progress.style.transform = 'scaleX(1)';
    }
  }

  selectLine(lineNum) {
    if (this.answered) return;
    this.answered = true;
    if (this.timer) this.timer.stop();
    this.round++;

    const diff = this.app.state.difficulty;
    const isCorrect = lineNum === this.current.bugLine;
    const timedOut = lineNum === -1;

    this.els.lines.querySelectorAll('.code-line-btn').forEach((btn) => {
      const n = Number(btn.dataset.line);
      btn.disabled = true;
      if (n === this.current.bugLine) btn.classList.add('is-correct');
      else if (n === lineNum) btn.classList.add('is-wrong');
    });

    if (isCorrect) {
      this.hits++;
      sound.success();
      const pts = PTS_BY_DIFF[diff] || 100;
      this.app.addScore(pts, true);
      this.app.recordGameBest('bugs', this.hits);
      this.els.feedback.className = 'feedback-card good';
      this.els.feedback.innerHTML = `<strong>Bug squashed (+${pts} pts)</strong><p>${escapeHtml(this.current.explanation)}</p>`;
    } else {
      sound.fail();
      this.app.resetStreak();
      const head = timedOut
        ? `Time's up — Bug was on line ${this.current.bugLine}`
        : `Line ${lineNum} is fine — Bug is on line ${this.current.bugLine}`;
      this.els.feedback.className = 'feedback-card bad';
      this.els.feedback.innerHTML = `<strong>${escapeHtml(head)}</strong><p>${escapeHtml(this.current.explanation)}</p>`;
    }

    this.els.ratio.textContent = `${this.hits}/${this.round}`;
    this.els.next.classList.remove('hidden');
  }
}
