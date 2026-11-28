import { LANGUAGES, LANGUAGE_MAP, LANGUAGE_PRESETS, DIFFICULTIES } from './data/languages.js';
import { TypingGame } from './games/typingGame.js';
import { BugGame } from './games/bugGame.js';
import { OutputGame } from './games/outputGame.js';
import { BigOGame } from './games/bigOGame.js';
import { ScrambleGame } from './games/scrambleGame.js';
import { FillGame } from './games/fillGame.js';
import { sound } from './sound.js';

const STORAGE_KEY = 'mechatech_state_v1';

const GAME_CATALOG = [
  {
    id: 'typing',
    name: 'Code Type Sprint',
    tagline: 'Timed code typing with live WPM, accuracy, mistakes & pace chart.',
    badge: 'WPM + TIMER',
    metricUnit: 'WPM',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M10 13h.01M14 13h.01M18 13h.01M8 16h8"/></svg>`,
    ctor: TypingGame,
  },
  {
    id: 'bugs',
    name: 'Bug Hunter',
    tagline: 'Inspect real production snippets and tap the exact broken line.',
    badge: 'DEBUGGING',
    metricUnit: 'SOLVED',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2l1.88 1.88M14.12 3.88L16 2M9 7.13v-1a3 3 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6Z"/><path d="M12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4"/></svg>`,
    ctor: BugGame,
  },
  {
    id: 'output',
    name: 'Trace Output',
    tagline: 'Mentally execute tricky code snippets and predict exact runtime output.',
    badge: 'RUNTIME',
    metricUnit: 'TRACED',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    ctor: OutputGame,
  },
  {
    id: 'bigo',
    name: 'Big-O Radar',
    tagline: 'Classify time and space complexity across real algorithms and data structures.',
    badge: 'ALGORITHMS',
    metricUnit: 'ANALYZED',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 17c3 0 6-2 8-6s3-6 4-7"/></svg>`,
    ctor: BigOGame,
  },
  {
    id: 'scramble',
    name: 'Syntax Scramble',
    tagline: 'Rebuild shuffled functions in execution order — dodge decoys on Hard.',
    badge: 'LOGIC',
    metricUnit: 'BUILT',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
    ctor: ScrambleGame,
  },
  {
    id: 'fill',
    name: 'Code Fill Blitz',
    tagline: 'Complete the missing keyword, operator, or standard library idiom fast.',
    badge: 'IDIOMS',
    metricUnit: 'MATCHED',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    ctor: FillGame,
  },
];

class MechaTechApp {
  constructor() {
    this.state = this.loadState();
    this.activeGameId = null;
    this.activeInstance = null;
    this.displayedScore = this.state.score;
    this.scoreAnimRaf = null;

    this.applyTheme();
    sound.setEnabled(this.state.soundEnabled);

    this.cacheDom();
    this.bindEvents();
    this.renderLanguageUI();
    this.renderDifficultyUI();
    this.renderHubCards();
    this.renderHud();
  }

  loadState() {
    const fallback = {
      languages: new Set(LANGUAGES.map((l) => l.id)),
      difficulty: 'medium',
      score: 0,
      streak: 0,
      bestWpm: { easy: 0, medium: 0, hard: 0 },
      bests: { bugs: 0, output: 0, bigo: 0, scramble: 0, fill: 0 },
      soundEnabled: true,
      theme: 'dark',
    };
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!raw) return fallback;
      const validIds = new Set(LANGUAGES.map((l) => l.id));
      const langs = Array.isArray(raw.languages)
        ? raw.languages.filter((id) => validIds.has(id))
        : [];
      return {
        languages: new Set(langs.length > 0 ? langs : LANGUAGES.map((l) => l.id)),
        difficulty: ['easy', 'medium', 'hard'].includes(raw.difficulty) ? raw.difficulty : 'medium',
        score: Number(raw.score) || 0,
        streak: Number(raw.streak) || 0,
        bestWpm: { ...fallback.bestWpm, ...(raw.bestWpm || {}) },
        bests: { ...fallback.bests, ...(raw.bests || {}) },
        soundEnabled: raw.soundEnabled !== false,
        theme: raw.theme === 'light' ? 'light' : 'dark',
      };
    } catch {
      return fallback;
    }
  }

  saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          languages: Array.from(this.state.languages),
          difficulty: this.state.difficulty,
          score: this.state.score,
          streak: this.state.streak,
          bestWpm: this.state.bestWpm,
          bests: this.state.bests,
          soundEnabled: this.state.soundEnabled,
          theme: this.state.theme,
        })
      );
    } catch {}
  }

  cacheDom() {
    this.els = {
      brandBtn: document.getElementById('brand-home'),
      langModalBtn: document.getElementById('lang-modal-trigger'),
      langSummary: document.getElementById('lang-summary-text'),
      hudScore: document.getElementById('hud-score'),
      hudStreak: document.getElementById('hud-streak'),
      soundBtn: document.getElementById('sound-toggle'),
      themeBtn: document.getElementById('theme-toggle'),

      hubView: document.getElementById('hub-view'),
      hubLangBar: document.getElementById('hub-lang-bar'),
      hubDiffBar: document.getElementById('hub-diff-bar'),
      hubGrid: document.getElementById('hub-games-grid'),
      ctaTyping: document.getElementById('cta-start-typing'),
      ctaRandom: document.getElementById('cta-quick-play'),

      gameView: document.getElementById('game-view'),
      backBtn: document.getElementById('back-to-hub'),
      gameTitle: document.getElementById('ws-game-title'),
      gameSub: document.getElementById('ws-game-sub'),
      wsDiffBar: document.getElementById('ws-diff-bar'),
      wsQuickSwitch: document.getElementById('ws-quick-switch'),
      wsStage: document.getElementById('ws-stage'),

      langDrawerBackdrop: document.getElementById('lang-drawer-backdrop'),
      langDrawer: document.getElementById('lang-drawer'),
      langDrawerClose: document.getElementById('lang-drawer-close'),
      langPresetRow: document.getElementById('lang-preset-row'),
      langCheckboxGrid: document.getElementById('lang-checkbox-grid'),
      langDrawerNote: document.getElementById('lang-drawer-note'),
      toast: document.getElementById('app-toast'),
    };
  }

  bindEvents() {
    this.els.brandBtn.addEventListener('click', (e) => {
      e.preventDefault();
      this.openHub();
    });

    this.els.backBtn.addEventListener('click', () => this.openHub());
    this.els.ctaTyping.addEventListener('click', () => this.openGame('typing'));
    this.els.ctaRandom.addEventListener('click', () => {
      const pick = GAME_CATALOG[Math.floor(Math.random() * GAME_CATALOG.length)];
      this.openGame(pick.id);
    });

    this.els.soundBtn.addEventListener('click', () => {
      this.state.soundEnabled = !this.state.soundEnabled;
      sound.setEnabled(this.state.soundEnabled);
      this.saveState();
      this.renderHud();
      if (this.state.soundEnabled) sound.keyClick(120);
    });

    this.els.themeBtn.addEventListener('click', () => {
      this.state.theme = this.state.theme === 'dark' ? 'light' : 'dark';
      this.applyTheme();
      this.saveState();
      this.renderHud();
      sound.keyClick(60);
    });

    // Language drawer open/close
    this.els.langModalBtn.addEventListener('click', () => this.toggleLangDrawer(true));
    this.els.langDrawerClose.addEventListener('click', () => this.toggleLangDrawer(false));
    this.els.langDrawerBackdrop.addEventListener('click', (e) => {
      if (e.target === this.els.langDrawerBackdrop) this.toggleLangDrawer(false);
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !this.els.langDrawerBackdrop.classList.contains('hidden')) {
        this.toggleLangDrawer(false);
      }
    });
  }

  applyTheme() {
    document.documentElement.setAttribute('data-theme', this.state.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', this.state.theme === 'dark' ? '#0c0e11' : '#f4f2ed');
    }
  }

  toggleLangDrawer(open) {
    this.els.langDrawerBackdrop.classList.toggle('hidden', !open);
    if (open) {
      this.els.langDrawerClose.focus();
    }
  }

  showToast(message) {
    this.els.toast.textContent = message;
    this.els.toast.classList.remove('hidden');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.els.toast.classList.add('hidden');
    }, 2000);
  }

  toggleLanguage(langId) {
    if (this.state.languages.has(langId)) {
      if (this.state.languages.size <= 1) {
        sound.keyError();
        this.showToast('Keep at least 1 language selected');
        return;
      }
      this.state.languages.delete(langId);
    } else {
      this.state.languages.add(langId);
    }
    sound.keyClick(80);
    this.onLanguagesUpdated();
  }

  soloLanguage(langId) {
    this.state.languages = new Set([langId]);
    sound.keyClick(140);
    this.onLanguagesUpdated();
  }

  applyPreset(langIds) {
    this.state.languages = new Set(langIds);
    sound.keyClick(100);
    this.onLanguagesUpdated();
  }

  onLanguagesUpdated() {
    this.saveState();
    this.renderLanguageUI();
    if (this.activeInstance && typeof this.activeInstance.onConfigChange === 'function') {
      this.activeInstance.onConfigChange();
    }
  }

  setDifficulty(diffId) {
    if (this.state.difficulty === diffId) return;
    this.state.difficulty = diffId;
    sound.keyClick(100);
    this.saveState();
    this.renderDifficultyUI();
    this.renderHubCards();
    if (this.activeInstance && typeof this.activeInstance.onConfigChange === 'function') {
      this.activeInstance.onConfigChange();
    }
  }

  renderLanguageUI() {
    const active = Array.from(this.state.languages);
    if (active.length === LANGUAGES.length) {
      this.els.langSummary.textContent = 'All 6 Langs';
    } else if (active.length <= 2) {
      this.els.langSummary.textContent = active.map((id) => LANGUAGE_MAP[id].short).join(' + ');
    } else {
      this.els.langSummary.textContent = `${active.length} Langs`;
    }

    // Inline quick language bar on Hub
    this.els.hubLangBar.innerHTML = LANGUAGES.map((l) => {
      const on = this.state.languages.has(l.id);
      return `
        <button class="lang-chip ${on ? 'active' : ''}" type="button" data-lang="${l.id}" aria-pressed="${on}">
          <span class="lang-dot" style="background:${l.color}"></span>
          <span>${l.name}</span>
        </button>`;
    }).join('');

    this.els.hubLangBar.querySelectorAll('.lang-chip').forEach((btn) => {
      btn.addEventListener('click', () => this.toggleLanguage(btn.dataset.lang));
    });

    // Presets inside Drawer
    this.els.langPresetRow.innerHTML = LANGUAGE_PRESETS.map(
      (p) => `<button class="btn btn-ghost btn-xs preset-btn" type="button" data-preset="${p.id}">${p.label}</button>`
    ).join('');
    this.els.langPresetRow.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = LANGUAGE_PRESETS.find((x) => x.id === btn.dataset.preset);
        if (p) this.applyPreset(p.langs);
      });
    });

    // Multi-select + Solo controls inside Drawer
    this.els.langCheckboxGrid.innerHTML = LANGUAGES.map((l) => {
      const on = this.state.languages.has(l.id);
      return `
        <div class="lang-row ${on ? 'active' : ''}">
          <button class="lang-row-toggle" type="button" data-lang="${l.id}" aria-pressed="${on}">
            <span class="lang-check">${on ? '✓' : ''}</span>
            <span class="lang-dot" style="background:${l.color}"></span>
            <span class="lang-row-name">${l.name}</span>
            <span class="lang-row-ext">${l.ext}</span>
          </button>
          <button class="lang-solo-btn" type="button" data-solo="${l.id}" title="Use only ${l.name}">Only</button>
        </div>`;
    }).join('');

    this.els.langCheckboxGrid.querySelectorAll('.lang-row-toggle').forEach((btn) => {
      btn.addEventListener('click', () => this.toggleLanguage(btn.dataset.lang));
    });
    this.els.langCheckboxGrid.querySelectorAll('.lang-solo-btn').forEach((btn) => {
      btn.addEventListener('click', () => this.soloLanguage(btn.dataset.solo));
    });

    this.els.langDrawerNote.textContent =
      active.length === 1
        ? `Focused on ${LANGUAGE_MAP[active[0]].name}. Tap others to mix multiple languages.`
        : `Mixing ${active.length} languages across all 6 games.`;
  }

  renderDifficultyUI() {
    const buildButtons = (container) => {
      container.innerHTML = DIFFICULTIES.map(
        (d) => `
          <button class="diff-btn ${this.state.difficulty === d.id ? 'active' : ''}" data-diff="${d.id}" type="button" aria-pressed="${this.state.difficulty === d.id}">
            ${d.label}
          </button>`
      ).join('');
      container.querySelectorAll('.diff-btn').forEach((btn) => {
        btn.addEventListener('click', () => this.setDifficulty(btn.dataset.diff));
      });
    };
    buildButtons(this.els.hubDiffBar);
    buildButtons(this.els.wsDiffBar);
  }

  renderHubCards() {
    const diff = this.state.difficulty;
    this.els.hubGrid.innerHTML = GAME_CATALOG.map((g) => {
      const bestVal = g.id === 'typing' ? this.state.bestWpm[diff] || 0 : this.state.bests[g.id] || 0;
      return `
        <button class="game-card ${g.id === 'typing' ? 'featured' : ''}" type="button" data-game="${g.id}">
          <div class="game-card-top">
            <span class="game-icon" aria-hidden="true">${g.icon}</span>
            <span class="game-badge">${g.badge}</span>
          </div>
          <h2 class="game-card-title">${g.name}</h2>
          <p class="game-card-desc">${g.tagline}</p>
          <div class="game-card-foot">
            <span class="best-readout">Best: <strong>${bestVal}</strong> ${g.metricUnit}</span>
            <span class="play-arrow" aria-hidden="true">Play →</span>
          </div>
        </button>`;
    }).join('');

    this.els.hubGrid.querySelectorAll('.game-card').forEach((card) => {
      card.addEventListener('click', () => this.openGame(card.dataset.game));
    });
  }

  renderQuickSwitcher() {
    this.els.wsQuickSwitch.innerHTML = GAME_CATALOG.map(
      (g) => `
        <button class="qs-tab ${this.activeGameId === g.id ? 'active' : ''}" type="button" data-game="${g.id}">
          ${g.name}
        </button>`
    ).join('');
    this.els.wsQuickSwitch.querySelectorAll('.qs-tab').forEach((btn) => {
      btn.addEventListener('click', () => this.openGame(btn.dataset.game));
    });
  }

  renderHud() {
    this.els.hudScore.textContent = String(Math.round(this.displayedScore));
    this.els.hudStreak.textContent = String(this.state.streak);
    this.els.soundBtn.setAttribute('aria-pressed', String(this.state.soundEnabled));
    this.els.soundBtn.title = this.state.soundEnabled ? 'Mute sound' : 'Enable sound';
    this.els.soundBtn.innerHTML = this.state.soundEnabled
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;

    this.els.themeBtn.title = this.state.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    this.els.themeBtn.innerHTML = this.state.theme === 'dark'
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  }

  animateScoreTo(target) {
    if (this.scoreAnimRaf) cancelAnimationFrame(this.scoreAnimRaf);
    const startVal = this.displayedScore;
    const startTime = performance.now();
    const dur = 320;
    const step = (now) => {
      const t = Math.min(1, (now - startTime) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      this.displayedScore = startVal + (target - startVal) * eased;
      this.els.hudScore.textContent = String(Math.round(this.displayedScore));
      if (t < 1) {
        this.scoreAnimRaf = requestAnimationFrame(step);
      } else {
        this.displayedScore = target;
        this.scoreAnimRaf = null;
      }
    };
    this.scoreAnimRaf = requestAnimationFrame(step);
  }

  addScore(points, bumpStreak = true) {
    if (bumpStreak) this.state.streak += 1;
    const streakBonus = Math.min(100, Math.max(0, (this.state.streak - 1) * 10));
    this.state.score += points + streakBonus;
    this.saveState();
    this.els.hudStreak.textContent = String(this.state.streak);
    this.animateScoreTo(this.state.score);
  }

  resetStreak() {
    this.state.streak = 0;
    this.saveState();
    this.els.hudStreak.textContent = '0';
  }

  recordTypingBest(wpm) {
    const diff = this.state.difficulty;
    if (wpm > (this.state.bestWpm[diff] || 0)) {
      this.state.bestWpm[diff] = wpm;
      this.saveState();
      return true;
    }
    return false;
  }

  recordGameBest(gameId, hits) {
    if (hits > (this.state.bests[gameId] || 0)) {
      this.state.bests[gameId] = hits;
      this.saveState();
      return true;
    }
    return false;
  }

  openHub() {
    if (this.activeInstance) {
      this.activeInstance.unmount();
      this.activeInstance = null;
    }
    this.activeGameId = null;
    this.els.gameView.classList.add('hidden');
    this.els.hubView.classList.remove('hidden');
    this.renderHubCards();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  openGame(gameId) {
    const meta = GAME_CATALOG.find((g) => g.id === gameId);
    if (!meta) return;

    if (this.activeInstance) {
      this.activeInstance.unmount();
      this.activeInstance = null;
    }

    this.activeGameId = gameId;
    this.els.hubView.classList.add('hidden');
    this.els.gameView.classList.remove('hidden');
    this.els.gameTitle.textContent = meta.name;
    this.els.gameSub.textContent = meta.tagline;
    this.renderQuickSwitcher();

    this.activeInstance = new meta.ctor(this);
    this.activeInstance.mount(this.els.wsStage);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__mechatech = new MechaTechApp();
});
