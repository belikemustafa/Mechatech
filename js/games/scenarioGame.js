import { escapeHtml } from '../highlight.js';
import { pickNextItem, shuffle, FrameTimer, formatSeconds } from '../utils.js';
import { sound } from '../sound.js';
import { fx } from '../fx.js';

/**
 * Reusable scenario-based mini-game engine powering Cyber Breach (Hacking),
 * AI & ML Forge, and CS General Knowledge — with distinct themed stage styles,
 * full Easy/Medium/Hard support, and global Timer ON/OFF + custom time support.
 */
export class ScenarioGame {
  constructor(app, config) {
    this.app = app;
    this.config = config;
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
    const { headerTitle, badgeLabel, stageClass, nextLabel } = this.config;
    this.container.innerHTML = `
      <div class="round-bar">
        <div class="round-meta">
          <span id="scn-tag" class="lang-pill">TAG</span>
          <span id="scn-prompt" class="round-prompt">Solve the challenge.</span>
        </div>
        <div class="round-right">
          <span id="scn-ratio" class="stat-chip">0/0</span>
          <span id="scn-timer" class="timer-chip">Relaxed</span>
        </div>
      </div>

      <div class="progress-track" aria-hidden="true">
        <div id="scn-progress" class="progress-fill"></div>
      </div>

      <div id="scn-card" class="editor-shell ${stageClass || ''} anim-enter">
        <div class="editor-topbar">
          <span class="editor-title">${escapeHtml(headerTitle)}</span>
          <span class="focus-hint">Keys 1–4 supported</span>
        </div>
        <div class="wire-stage">
          <span class="wire-badge">${escapeHtml(badgeLabel)}</span>
          <pre id="scn-artifact" class="artifact-pre mono"></pre>
        </div>
      </div>

      <div id="scn-options" class="choices-grid single-col"></div>
      <div id="scn-feedback" class="feedback-card hidden" aria-live="polite"></div>

      <div class="round-footer">
        <button id="scn-next" class="btn btn-primary full-width hidden" type="button">${escapeHtml(nextLabel)}</button>
      </div>
    `;

    this.els = {
      tag: this.container.querySelector('#scn-tag'),
      prompt: this.container.querySelector('#scn-prompt'),
      ratio: this.container.querySelector('#scn-ratio'),
      timer: this.container.querySelector('#scn-timer'),
      progress: this.container.querySelector('#scn-progress'),
      card: this.container.querySelector('#scn-card'),
      artifact: this.container.querySelector('#scn-artifact'),
      options: this.container.querySelector('#scn-options'),
      feedback: this.container.querySelector('#scn-feedback'),
      next: this.container.querySelector('#scn-next'),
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
    const pool = this.config.data.filter((x) => x.difficulty === diff);
    this.current = pickNextItem(pool.length ? pool : this.config.data, this.recentIds);
    if (!this.current) return;

    this.els.tag.textContent = this.current.tag;
    this.els.prompt.textContent = this.current.prompt;
    this.els.artifact.textContent = this.current.artifact;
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

    const sec = this.app.resolveRoundTime(this.config.defaultTimes[diff] ?? 24);
    if (sec > 0) {
      this.els.timer.classList.remove('muted');
      this.els.timer.classList.remove('danger');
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
      const pts = this.config.points[diff] || 110;
      this.app.addScore(pts, true, btnEl);
      this.app.recordGameBest(this.config.gameId, this.hits);
      this.els.feedback.className = 'feedback-card good anim-enter';
      this.els.feedback.innerHTML = `<strong>${escapeHtml(this.config.winLabel)} (+${pts} pts)</strong><p>${escapeHtml(this.current.explanation)}</p>`;
    } else {
      sound.fail();
      fx.shake(this.els.card);
      this.app.resetStreak();
      const head = selected === null
        ? `Time's up — Answer: ${this.current.answer}`
        : `Correct answer: ${this.current.answer}`;
      this.els.feedback.className = 'feedback-card bad anim-enter';
      this.els.feedback.innerHTML = `<strong>${escapeHtml(head)}</strong><p>${escapeHtml(this.current.explanation)}</p>`;
    }

    this.els.ratio.textContent = `${this.hits}/${this.round}`;
    this.els.next.classList.remove('hidden');
  }
}
