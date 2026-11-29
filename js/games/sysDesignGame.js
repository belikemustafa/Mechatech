import { SYSDESIGN_DATA } from '../data/sysDesignData.js';
import { escapeHtml } from '../highlight.js';
import { pickNextItem, shuffle, FrameTimer, formatSeconds } from '../utils.js';
import { sound } from '../sound.js';
import { fx } from '../fx.js';

const TIME_BY_DIFF = { easy: 0, medium: 28, hard: 18 };
const PTS_BY_DIFF = { easy: 110, medium: 165, hard: 240 };

export class SysDesignGame {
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
          <span id="sd-tag" class="lang-pill">SCALING</span>
          <span id="sd-prompt" class="round-prompt">Diagnose the architecture incident.</span>
        </div>
        <div class="round-right">
          <span id="sd-ratio" class="stat-chip">0/0</span>
          <span id="sd-timer" class="timer-chip">Relaxed</span>
        </div>
      </div>

      <div class="progress-track" aria-hidden="true">
        <div id="sd-progress" class="progress-fill"></div>
      </div>

      <div id="sd-card" class="editor-shell anim-enter">
        <div class="editor-topbar">
          <span class="editor-title">Production Incident Brief</span>
          <span class="focus-hint">Keys 1–4 supported</span>
        </div>
        <div class="wire-stage">
          <span class="wire-badge">INCIDENT TELEMETRY</span>
          <p id="sd-scenario" class="scenario-text"></p>
        </div>
      </div>

      <div id="sd-options" class="choices-grid single-col"></div>
      <div id="sd-feedback" class="feedback-card hidden" aria-live="polite"></div>

      <div class="round-footer">
        <button id="sd-next" class="btn btn-primary full-width hidden" type="button">Next Incident →</button>
      </div>
    `;

    this.els = {
      tag: this.container.querySelector('#sd-tag'),
      prompt: this.container.querySelector('#sd-prompt'),
      ratio: this.container.querySelector('#sd-ratio'),
      timer: this.container.querySelector('#sd-timer'),
      progress: this.container.querySelector('#sd-progress'),
      card: this.container.querySelector('#sd-card'),
      scenario: this.container.querySelector('#sd-scenario'),
      options: this.container.querySelector('#sd-options'),
      feedback: this.container.querySelector('#sd-feedback'),
      next: this.container.querySelector('#sd-next'),
    };

    this.els.next.addEventListener('click', () => this.nextRound());
  }

  onKeydown(e) {
    if (!this.container) return;
    if (!this.answered && ['1', '2', '3', '4'].includes(e.key)) {
      const idx = Number(e.key) - 1;
      if (this.options[idx] !== undefined) this.choose(this.options[idx], null);
    } else if (this.answered && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      this.nextRound();
    }
  }

  nextRound() {
    if (this.timer) this.timer.stop();
    this.answered = false;
    const diff = this.app.state.difficulty;
    const pool = SYSDESIGN_DATA.filter((x) => x.difficulty === diff);
    this.current = pickNextItem(pool.length ? pool : SYSDESIGN_DATA, this.recentIds);
    if (!this.current) return;

    this.els.tag.textContent = this.current.tag;
    this.els.prompt.textContent = this.current.prompt;
    this.els.scenario.textContent = this.current.scenario;
    this.els.feedback.classList.add('hidden');
    this.els.next.classList.add('hidden');
    this.els.ratio.textContent = `${this.hits}/${this.round}`;

    this.els.card.classList.remove('anim-enter');
    void this.els.card.offsetWidth;
    this.els.card.classList.add('anim-enter');

    this.options = shuffle(this.current.options);
    this.els.options.innerHTML = this.options
      .map(
        (opt, i) => `
        <button class="choice-btn" type="button" data-idx="${i}">
          <span class="choice-key">${i + 1}</span>
          <span class="choice-text">${escapeHtml(opt)}</span>
        </button>`
      )
      .join('');

    this.els.options.querySelectorAll('.choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => this.choose(this.options[Number(btn.dataset.idx)], btn));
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
        onExpire: () => this.choose(null, null),
      });
      this.timer.start();
    } else {
      this.els.timer.textContent = 'Timer Off';
      this.els.timer.classList.remove('danger');
      this.els.timer.classList.add('muted');
      this.els.progress.style.transform = 'scaleX(1)';
    }
  }

  choose(selected, btnEl) {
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
      const pts = PTS_BY_DIFF[diff] || 110;
      this.app.addScore(pts, true, btnEl);
      this.app.recordGameBest('sysdesign', this.hits);
      this.els.feedback.className = 'feedback-card good anim-enter';
      this.els.feedback.innerHTML = `<strong>Incident resolved (+${pts} pts)</strong><p>${escapeHtml(this.current.explanation)}</p>`;
    } else {
      sound.fail();
      fx.shake(this.els.card);
      this.app.resetStreak();
      const head = selected === null
        ? `Time's up — Best fix: ${this.current.answer}`
        : `Recommended fix: ${this.current.answer}`;
      this.els.feedback.className = 'feedback-card bad anim-enter';
      this.els.feedback.innerHTML = `<strong>${escapeHtml(head)}</strong><p>${escapeHtml(this.current.explanation)}</p>`;
    }

    this.els.ratio.textContent = `${this.hits}/${this.round}`;
    this.els.next.classList.remove('hidden');
  }
}
