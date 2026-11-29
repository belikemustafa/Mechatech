import { BIGO_DATA } from '../data/bigOData.js';
import { LANGUAGE_MAP } from '../data/languages.js';
import { highlightCode, escapeHtml } from '../highlight.js';
import { filterPool, pickNextItem, shuffle, FrameTimer, formatSeconds } from '../utils.js';
import { sound } from '../sound.js';

const TIME_BY_DIFF = { easy: 0, medium: 22, hard: 13 };
const PTS_BY_DIFF = { easy: 100, medium: 150, hard: 220 };

export class BigOGame {
  constructor(app) {
    this.app = app;
    this.container = null;
    this.recentIds = [];
    this.current = null;
    this.options = [];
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
          <span id="bo-lang" class="lang-pill">JS</span>
          <span id="bo-metric" class="round-prompt">Classify Time Complexity</span>
        </div>
        <div class="round-right">
          <span id="bo-ratio" class="stat-chip">0/0</span>
          <span id="bo-timer" class="timer-chip">Relaxed</span>
        </div>
      </div>

      <div class="progress-track" aria-hidden="true">
        <div id="bo-progress" class="progress-fill"></div>
      </div>

      <div class="editor-shell">
        <div class="editor-topbar">
          <span id="bo-file" class="editor-title">complexity.js</span>
          <span class="focus-hint">Keys 1–4 supported</span>
        </div>
        <pre id="bo-code" class="code-display"></pre>
      </div>

      <div id="bo-options" class="choices-grid"></div>
      <div id="bo-feedback" class="feedback-card hidden" aria-live="polite"></div>

      <div class="round-footer">
        <button id="bo-next" class="btn btn-primary full-width hidden" type="button">Next Algorithm →</button>
      </div>
    `;

    this.els = {
      lang: this.container.querySelector('#bo-lang'),
      metric: this.container.querySelector('#bo-metric'),
      ratio: this.container.querySelector('#bo-ratio'),
      timer: this.container.querySelector('#bo-timer'),
      progress: this.container.querySelector('#bo-progress'),
      file: this.container.querySelector('#bo-file'),
      code: this.container.querySelector('#bo-code'),
      options: this.container.querySelector('#bo-options'),
      feedback: this.container.querySelector('#bo-feedback'),
      next: this.container.querySelector('#bo-next'),
    };

    this.els.next.addEventListener('click', () => this.nextRound());
  }

  onKeydown(e) {
    if (!this.container) return;
    if (!this.answered && ['1', '2', '3', '4'].includes(e.key)) {
      const idx = Number(e.key) - 1;
      if (this.options[idx] !== undefined) this.choose(this.options[idx]);
    } else if (this.answered && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      this.nextRound();
    }
  }

  nextRound() {
    if (this.timer) this.timer.stop();
    this.answered = false;
    const diff = this.app.state.difficulty;
    const pool = filterPool(BIGO_DATA, this.app.state.languages, diff);
    this.current = pickNextItem(pool, this.recentIds);
    if (!this.current) return;

    const langMeta = LANGUAGE_MAP[this.current.lang];
    this.app.setLangBadge(this.els.lang, this.current.lang);
    this.els.metric.textContent = `Identify the ${this.current.metric}`;
    this.els.file.textContent = `analysis${langMeta ? langMeta.ext : ''}`;
    this.els.code.innerHTML = highlightCode(this.current.code, this.current.lang);
    this.els.feedback.classList.add('hidden');
    this.els.next.classList.add('hidden');
    this.els.ratio.textContent = `${this.hits}/${this.round}`;

    this.options = shuffle(this.current.options);
    this.els.options.innerHTML = this.options
      .map(
        (opt, i) => `
        <button class="choice-btn mono" type="button" data-idx="${i}">
          <span class="choice-key">${i + 1}</span>
          <span class="choice-text">${escapeHtml(opt)}</span>
        </button>`
      )
      .join('');

    this.els.options.querySelectorAll('.choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => this.choose(this.options[Number(btn.dataset.idx)]));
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
        onExpire: () => this.choose(null),
      });
      this.timer.start();
    } else {
      this.els.timer.textContent = 'Timer Off';
      this.els.timer.classList.remove('danger');
      this.els.timer.classList.add('muted');
      this.els.progress.style.transform = 'scaleX(1)';
    }
  }

  choose(selected) {
    if (this.answered) return;
    this.answered = true;
    if (this.timer) this.timer.stop();
    this.round++;

    const diff = this.app.state.difficulty;
    const isCorrect = selected === this.current.answer;

    this.els.options.querySelectorAll('.choice-btn').forEach((btn) => {
      const val = this.options[Number(btn.dataset.idx)];
      btn.disabled = true;
      if (val === this.current.answer) btn.classList.add('is-correct');
      else if (val === selected) btn.classList.add('is-wrong');
    });

    if (isCorrect) {
      this.hits++;
      sound.success();
      const pts = PTS_BY_DIFF[diff] || 100;
      this.app.addScore(pts, true);
      this.app.recordGameBest('bigo', this.hits);
      this.els.feedback.className = 'feedback-card good';
      this.els.feedback.innerHTML = `<strong>Spot on: ${escapeHtml(this.current.answer)} (+${pts} pts)</strong><p>${escapeHtml(this.current.explanation)}</p>`;
    } else {
      sound.fail();
      this.app.resetStreak();
      const head = selected === null
        ? `Time's up — Answer is ${this.current.answer}`
        : `Correct complexity: ${this.current.answer}`;
      this.els.feedback.className = 'feedback-card bad';
      this.els.feedback.innerHTML = `<strong>${escapeHtml(head)}</strong><p>${escapeHtml(this.current.explanation)}</p>`;
    }

    this.els.ratio.textContent = `${this.hits}/${this.round}`;
    this.els.next.classList.remove('hidden');
  }
}
