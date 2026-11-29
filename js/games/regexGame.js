import { REGEX_DATA } from '../data/regexData.js';
import { escapeHtml } from '../highlight.js';
import { pickNextItem, shuffle, FrameTimer, formatSeconds } from '../utils.js';
import { sound } from '../sound.js';
import { fx } from '../fx.js';

const TIME_BY_DIFF = { easy: 0, medium: 28, hard: 18 };
const PTS_BY_DIFF = { easy: 110, medium: 165, hard: 240 };

/**
 * Regex Lab — interactive multi-select pattern matching!
 * Tap every test string that matches the regular expression, then hit Check.
 */
export class RegexGame {
  constructor(app) {
    this.app = app;
    this.container = null;
    this.recentIds = [];
    this.current = null;
    this.samples = [];
    this.selected = new Set();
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
          <span class="lang-pill">REGEX</span>
          <span id="rx-hint" class="round-prompt">Select ALL strings that match this pattern.</span>
        </div>
        <div class="round-right">
          <span id="rx-ratio" class="stat-chip">0/0</span>
          <span id="rx-timer" class="timer-chip">Relaxed</span>
        </div>
      </div>

      <div class="progress-track" aria-hidden="true">
        <div id="rx-progress" class="progress-fill"></div>
      </div>

      <div id="rx-card" class="editor-shell anim-enter">
        <div class="editor-topbar">
          <span class="editor-title">Pattern Matcher</span>
          <span class="focus-hint">Toggle all matches</span>
        </div>
        <div class="regex-banner mono">
          <span class="rx-slash">/</span><span id="rx-pattern"></span><span class="rx-slash">/</span><span id="rx-flags" class="rx-flags"></span>
        </div>
      </div>

      <div id="rx-samples" class="choices-grid"></div>
      <div id="rx-feedback" class="feedback-card hidden" aria-live="polite"></div>

      <div class="round-footer">
        <button id="rx-check" class="btn btn-primary full-width" type="button">Check Matches</button>
        <button id="rx-next" class="btn btn-primary full-width hidden" type="button">Next Regex →</button>
      </div>
    `;

    this.els = {
      hint: this.container.querySelector('#rx-hint'),
      ratio: this.container.querySelector('#rx-ratio'),
      timer: this.container.querySelector('#rx-timer'),
      progress: this.container.querySelector('#rx-progress'),
      card: this.container.querySelector('#rx-card'),
      pattern: this.container.querySelector('#rx-pattern'),
      flags: this.container.querySelector('#rx-flags'),
      samples: this.container.querySelector('#rx-samples'),
      feedback: this.container.querySelector('#rx-feedback'),
      check: this.container.querySelector('#rx-check'),
      next: this.container.querySelector('#rx-next'),
    };

    this.els.check.addEventListener('click', () => this.verify(false));
    this.els.next.addEventListener('click', () => this.nextRound());
  }

  nextRound() {
    if (this.timer) this.timer.stop();
    this.answered = false;
    this.selected.clear();
    const diff = this.app.state.difficulty;
    const pool = REGEX_DATA.filter((x) => x.difficulty === diff);
    this.current = pickNextItem(pool.length ? pool : REGEX_DATA, this.recentIds);
    if (!this.current) return;

    this.els.hint.textContent = this.current.hint;
    this.els.pattern.textContent = this.current.pattern;
    this.els.flags.textContent = this.current.flags || '';
    this.els.feedback.classList.add('hidden');
    this.els.check.classList.remove('hidden');
    this.els.next.classList.add('hidden');
    this.els.ratio.textContent = `${this.hits}/${this.round}`;

    this.els.card.classList.remove('anim-enter');
    void this.els.card.offsetWidth;
    this.els.card.classList.add('anim-enter');

    this.samples = shuffle(this.current.samples);
    this.renderSamples();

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

  renderSamples() {
    this.els.samples.innerHTML = this.samples
      .map((str, idx) => {
        const on = this.selected.has(str);
        return `
          <button class="choice-btn mono regex-sample ${on ? 'is-selected' : ''}" type="button" data-idx="${idx}" aria-pressed="${on}">
            <span class="choice-key">${on ? '✓' : '·'}</span>
            <span class="choice-text">${escapeHtml(str)}</span>
          </button>`;
      })
      .join('');

    this.els.samples.querySelectorAll('.regex-sample').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (this.answered) return;
        const val = this.samples[Number(btn.dataset.idx)];
        if (this.selected.has(val)) this.selected.delete(val);
        else this.selected.add(val);
        sound.keyClick(90);
        this.renderSamples();
      });
    });
  }

  verify(timedOut) {
    if (this.answered) return;
    this.answered = true;
    if (this.timer) this.timer.stop();
    this.round++;

    const expectedSet = new Set(this.current.matches);
    const isCorrect =
      !timedOut &&
      this.selected.size === expectedSet.size &&
      [...expectedSet].every((x) => this.selected.has(x));

    this.els.samples.querySelectorAll('.regex-sample').forEach((btn) => {
      const val = this.samples[Number(btn.dataset.idx)];
      btn.disabled = true;
      btn.classList.remove('is-selected');
      const shouldMatch = expectedSet.has(val);
      const userPicked = this.selected.has(val);
      if (shouldMatch && userPicked) btn.classList.add('is-correct');
      else if (shouldMatch && !userPicked) btn.classList.add('is-missed');
      else if (!shouldMatch && userPicked) btn.classList.add('is-wrong');
    });

    const diff = this.app.state.difficulty;
    if (isCorrect) {
      this.hits++;
      sound.success();
      const pts = PTS_BY_DIFF[diff] || 110;
      this.app.addScore(pts, true, this.els.check);
      this.app.recordGameBest('regex', this.hits);
      this.els.feedback.className = 'feedback-card good anim-enter';
      this.els.feedback.innerHTML = `<strong>Exact match set! (+${pts} pts)</strong><p>${escapeHtml(this.current.explanation)}</p>`;
    } else {
      sound.fail();
      fx.shake(this.els.card);
      this.app.resetStreak();
      const head = timedOut
        ? `Time's up — Matches: ${this.current.matches.join(', ')}`
        : `Exact matches were: ${this.current.matches.join(', ')}`;
      this.els.feedback.className = 'feedback-card bad anim-enter';
      this.els.feedback.innerHTML = `<strong>${escapeHtml(head)}</strong><p>${escapeHtml(this.current.explanation)}</p>`;
    }

    this.els.ratio.textContent = `${this.hits}/${this.round}`;
    this.els.check.classList.add('hidden');
    this.els.next.classList.remove('hidden');
  }
}
