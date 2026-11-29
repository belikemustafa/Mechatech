import { SCRAMBLE_DATA } from '../data/scrambleData.js';
import { LANGUAGE_MAP } from '../data/languages.js';
import { highlightCode, escapeHtml } from '../highlight.js';
import { filterPool, pickNextItem, shuffle, FrameTimer, formatSeconds } from '../utils.js';
import { sound } from '../sound.js';

const TIME_BY_DIFF = { easy: 0, medium: 45, hard: 35 };
const PTS_BY_DIFF = { easy: 120, medium: 180, hard: 260 };

/**
 * Syntax Scramble — mobile-friendly tap-to-place & reorder code builder.
 * On Hard mode, a subtle decoy line is mixed into the bank and must be left out!
 */
export class ScrambleGame {
  constructor(app) {
    this.app = app;
    this.container = null;
    this.recentIds = [];
    this.current = null;
    this.bank = []; // [{ id, text, isDecoy }]
    this.placed = []; // array of item IDs
    this.answered = false;
    this.round = 0;
    this.hits = 0;
    this.timer = null;
  }

  mount(container) {
    this.container = container;
    this.renderShell();
    this.nextRound();
  }

  unmount() {
    if (this.timer) this.timer.stop();
    this.container = null;
  }

  onConfigChange() {
    this.nextRound();
  }

  renderShell() {
    this.container.innerHTML = `
      <div class="round-bar">
        <div class="round-meta">
          <span id="sc-lang" class="lang-pill">JS</span>
          <span id="sc-prompt" class="round-prompt">Tap lines in order to rebuild the function.</span>
        </div>
        <div class="round-right">
          <span id="sc-ratio" class="stat-chip">0/0</span>
          <span id="sc-timer" class="timer-chip">Relaxed</span>
        </div>
      </div>

      <div class="progress-track" aria-hidden="true">
        <div id="sc-progress" class="progress-fill"></div>
      </div>

      <div class="editor-shell">
        <div class="editor-topbar">
          <span id="sc-title" class="editor-title">Rebuild Function</span>
          <span id="sc-count" class="focus-hint">0 / 0 lines</span>
        </div>
        <div id="sc-target" class="scramble-target" aria-label="Assembled code"></div>
      </div>

      <div class="scramble-bank-wrap">
        <div class="scramble-bank-head">
          <span class="bank-label">Available Lines</span>
          <button id="sc-clear" class="btn btn-ghost btn-xs" type="button">Reset Order</button>
        </div>
        <div id="sc-bank" class="scramble-bank"></div>
      </div>

      <div id="sc-feedback" class="feedback-card hidden" aria-live="polite"></div>

      <div class="round-footer scramble-actions">
        <button id="sc-check" class="btn btn-primary full-width" type="button">Verify Solution</button>
        <button id="sc-next" class="btn btn-primary full-width hidden" type="button">Next Puzzle →</button>
      </div>
    `;

    this.els = {
      lang: this.container.querySelector('#sc-lang'),
      prompt: this.container.querySelector('#sc-prompt'),
      ratio: this.container.querySelector('#sc-ratio'),
      timer: this.container.querySelector('#sc-timer'),
      progress: this.container.querySelector('#sc-progress'),
      title: this.container.querySelector('#sc-title'),
      count: this.container.querySelector('#sc-count'),
      target: this.container.querySelector('#sc-target'),
      bank: this.container.querySelector('#sc-bank'),
      clear: this.container.querySelector('#sc-clear'),
      feedback: this.container.querySelector('#sc-feedback'),
      check: this.container.querySelector('#sc-check'),
      next: this.container.querySelector('#sc-next'),
    };

    this.els.clear.addEventListener('click', () => {
      if (this.answered) return;
      this.placed = [];
      sound.keyClick(-80);
      this.renderZones();
    });
    this.els.check.addEventListener('click', () => this.verify(false));
    this.els.next.addEventListener('click', () => this.nextRound());
  }

  nextRound() {
    if (this.timer) this.timer.stop();
    this.answered = false;
    const diff = this.app.state.difficulty;
    const pool = filterPool(SCRAMBLE_DATA, this.app.state.languages, diff);
    this.current = pickNextItem(pool, this.recentIds);
    if (!this.current) return;

    const langMeta = LANGUAGE_MAP[this.current.lang];
    this.app.setLangBadge(this.els.lang, this.current.lang);
    this.els.title.textContent = this.current.title;
    this.els.prompt.textContent = this.current.decoy
      ? `Place ${this.current.lines.length} lines in order — leave the decoy line out!`
      : `Tap lines in order to reconstruct the ${langMeta ? langMeta.name : ''} function.`;
    this.els.feedback.classList.add('hidden');
    this.els.check.classList.remove('hidden');
    this.els.next.classList.add('hidden');
    this.els.clear.disabled = false;
    this.els.ratio.textContent = `${this.hits}/${this.round}`;

    const items = this.current.lines.map((text, idx) => ({
      id: `line-${idx}`,
      text,
      isDecoy: false,
    }));
    if (this.current.decoy) {
      items.push({ id: 'decoy-0', text: this.current.decoy, isDecoy: true });
    }
    this.bank = shuffle(items);
    this.placed = [];
    this.renderZones();

    const sec = this.app.resolveRoundTime(TIME_BY_DIFF[diff] || 50);
    if (sec > 0) {
      this.els.timer.classList.remove('muted', 'danger');
      this.timer = new FrameTimer({
        durationSec: sec,
        onTick: (ratio, rem) => {
          this.els.progress.style.transform = `scaleX(${ratio})`;
          this.els.timer.textContent = formatSeconds(rem);
          this.els.timer.classList.toggle('danger', rem <= 6);
        },
        onExpire: () => this.verify(true),
      });
      this.timer.start();
    } else {
      this.els.timer.textContent = 'Timer Off';
      this.els.timer.classList.remove('danger');
      this.els.timer.classList.add('muted');
      this.els.progress.style.transform = 'scaleX(1)';
    }
  }

  renderZones() {
    const needed = this.current.lines.length;
    this.els.count.textContent = `${this.placed.length} / ${needed} lines`;
    this.els.check.disabled = this.placed.length !== needed;

    // Target zone
    if (this.placed.length === 0) {
      this.els.target.innerHTML = `<div class="scramble-placeholder">Tap lines below in execution order…</div>`;
    } else {
      this.els.target.innerHTML = this.placed
        .map((id, idx) => {
          const item = this.bank.find((b) => b.id === id);
          return `
            <div class="scramble-placed-row" data-placed-idx="${idx}">
              <span class="line-no">${idx + 1}</span>
              <code class="line-code">${highlightCode(item.text, this.current.lang)}</code>
              <div class="row-ctrls">
                <button class="mini-ctrl" type="button" data-act="up" data-idx="${idx}" aria-label="Move up" ${idx === 0 || this.answered ? 'disabled' : ''}>↑</button>
                <button class="mini-ctrl" type="button" data-act="down" data-idx="${idx}" aria-label="Move down" ${idx === this.placed.length - 1 || this.answered ? 'disabled' : ''}>↓</button>
                <button class="mini-ctrl remove" type="button" data-act="rm" data-idx="${idx}" aria-label="Remove line" ${this.answered ? 'disabled' : ''}>×</button>
              </div>
            </div>`;
        })
        .join('');

      this.els.target.querySelectorAll('.mini-ctrl').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (this.answered) return;
          const idx = Number(btn.dataset.idx);
          const act = btn.dataset.act;
          if (act === 'up' && idx > 0) {
            [this.placed[idx - 1], this.placed[idx]] = [this.placed[idx], this.placed[idx - 1]];
          } else if (act === 'down' && idx < this.placed.length - 1) {
            [this.placed[idx], this.placed[idx + 1]] = [this.placed[idx + 1], this.placed[idx]];
          } else if (act === 'rm') {
            this.placed.splice(idx, 1);
          }
          sound.keyClick(40);
          this.renderZones();
        });
      });
    }

    // Bank zone
    const placedSet = new Set(this.placed);
    const remaining = this.bank.filter((b) => !placedSet.has(b.id));
    this.els.bank.innerHTML = remaining
      .map(
        (item) => `
        <button class="scramble-chip" type="button" data-id="${item.id}" ${this.answered ? 'disabled' : ''}>
          <code>${highlightCode(item.text, this.current.lang)}</code>
        </button>`
      )
      .join('');

    this.els.bank.querySelectorAll('.scramble-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (this.answered) return;
        if (this.placed.length >= this.current.lines.length) {
          sound.keyError();
          return;
        }
        this.placed.push(btn.dataset.id);
        sound.keyClick(80);
        this.renderZones();
      });
    });
  }

  verify(timedOut) {
    if (this.answered) return;
    this.answered = true;
    if (this.timer) this.timer.stop();
    this.round++;
    this.els.clear.disabled = true;

    const placedTexts = this.placed.map((id) => this.bank.find((b) => b.id === id)?.text || '');
    const isCorrect =
      !timedOut &&
      placedTexts.length === this.current.lines.length &&
      placedTexts.every((t, i) => t.trim() === this.current.lines[i].trim());

    const diff = this.app.state.difficulty;
    this.renderZones();

    if (isCorrect) {
      this.hits++;
      sound.success();
      const pts = PTS_BY_DIFF[diff] || 120;
      this.app.addScore(pts, true);
      this.app.recordGameBest('scramble', this.hits);
      this.els.feedback.className = 'feedback-card good';
      this.els.feedback.innerHTML = `<strong>Clean build! (+${pts} pts)</strong><p>Every line is in the exact right order${this.current.decoy ? ' and you avoided the decoy!' : '.'}</p>`;
    } else {
      sound.fail();
      this.app.resetStreak();
      const expectedCode = this.current.lines.map((l) => escapeHtml(l)).join('\n');
      const head = timedOut ? "Time's up! Correct order:" : 'Not quite right. Expected order:';
      this.els.feedback.className = 'feedback-card bad';
      this.els.feedback.innerHTML = `<strong>${head}</strong><pre class="solution-pre">${expectedCode}</pre>`;
    }

    this.els.ratio.textContent = `${this.hits}/${this.round}`;
    this.els.check.classList.add('hidden');
    this.els.next.classList.remove('hidden');
  }
}
