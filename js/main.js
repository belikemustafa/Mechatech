import { LANGUAGES, LANGUAGE_MAP, LANGUAGE_PRESETS, DIFFICULTIES } from './data/languages.js';
import { THEMES, THEME_MAP } from './data/themes.js';
import { TypingGame } from './games/typingGame.js';
import { BugGame } from './games/bugGame.js';
import { OutputGame } from './games/outputGame.js';
import { BigOGame } from './games/bigOGame.js';
import { ScrambleGame } from './games/scrambleGame.js';
import { FillGame } from './games/fillGame.js';
import { HttpGame } from './games/httpGame.js';
import { CssLabGame } from './games/cssLabGame.js';
import { RegexGame } from './games/regexGame.js';
import { SysDesignGame } from './games/sysDesignGame.js';
import { ScenarioGame } from './games/scenarioGame.js';
import { HACKING_DATA } from './data/hackingData.js';
import { AI_DATA } from './data/aiData.js';
import { GK_DATA } from './data/gkData.js';
import { sound } from './sound.js';
import { fx } from './fx.js';

const STORAGE_KEY = 'mechatech_state_v3';

const TIMER_DURATIONS = [
  { val: 0, label: 'Auto' },
  { val: 10, label: '10s' },
  { val: 15, label: '15s' },
  { val: 20, label: '20s' },
  { val: 30, label: '30s' },
  { val: 45, label: '45s' },
  { val: 60, label: '60s' },
  { val: 90, label: '90s' },
];

const GAME_CATEGORIES = [
  { id: 'all', label: 'All 13 Games' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'secai', label: 'Hacking & AI' },
  { id: 'core', label: 'Core & GK' },
];

class HackingGame extends ScenarioGame {
  constructor(app) {
    super(app, {
      gameId: 'hacking',
      data: HACKING_DATA,
      headerTitle: 'root@target:~$ exploit-defense',
      badgeLabel: 'SECURITY INTERCEPT',
      stageClass: 'stage-hack',
      winLabel: 'Vulnerability neutralized',
      nextLabel: 'Next Target →',
      defaultTimes: { easy: 35, medium: 26, hard: 16 },
      points: { easy: 110, medium: 170, hard: 250 },
    });
  }
}

class AiForgeGame extends ScenarioGame {
  constructor(app) {
    super(app, {
      gameId: 'ai',
      data: AI_DATA,
      headerTitle: 'neural-eval :: llm-pipeline',
      badgeLabel: 'AI / ML TELEMETRY',
      stageClass: 'stage-ai',
      winLabel: 'Model insight locked',
      nextLabel: 'Next AI Challenge →',
      defaultTimes: { easy: 35, medium: 26, hard: 16 },
      points: { easy: 110, medium: 170, hard: 250 },
    });
  }
}

class GkGame extends ScenarioGame {
  constructor(app) {
    super(app, {
      gameId: 'gk',
      data: GK_DATA,
      headerTitle: 'cs-core :: knowledge-check',
      badgeLabel: 'CS FUNDAMENTALS',
      stageClass: 'stage-gk',
      winLabel: 'Verified knowledge',
      nextLabel: 'Next Question →',
      defaultTimes: { easy: 35, medium: 24, hard: 15 },
      points: { easy: 100, medium: 150, hard: 220 },
    });
  }
}

const GAME_CATALOG = [
  {
    id: 'typing',
    name: 'Code Type Sprint',
    tagline: 'Timed code typing across 13 languages with live WPM, accuracy, mistakes & pace chart.',
    badge: 'WPM + TIMER',
    track: ['core', 'frontend', 'backend'],
    metricUnit: 'WPM',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M10 13h.01M14 13h.01M18 13h.01M8 16h8"/></svg>`,
    ctor: TypingGame,
  },
  {
    id: 'hacking',
    name: 'Cyber Breach',
    tagline: 'Ethical hacking & AppSec — SQLi, XSS, SSRF, JWT exploits, timing attacks & defenses.',
    badge: 'HACKING',
    track: ['secai', 'backend'],
    metricUnit: 'PATCHED',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9.5 12.5L11 14l3.5-4"/></svg>`,
    ctor: HackingGame,
  },
  {
    id: 'ai',
    name: 'AI & ML Forge',
    tagline: 'Transformers, RAG, embeddings, quantization, LoRA, KV cache & prompt security.',
    badge: 'AI / LLM',
    track: ['secai', 'backend'],
    metricUnit: 'TRAINED',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>`,
    ctor: AiForgeGame,
  },
  {
    id: 'gk',
    name: 'CS General Knowledge',
    tagline: 'OS kernels, Linux permissions, TCP/QUIC, Git internals, CPU cache lines & binary.',
    badge: 'TRIVIA / CS',
    track: ['core'],
    metricUnit: 'MASTERED',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    ctor: GkGame,
  },
  {
    id: 'bugs',
    name: 'Bug Hunter',
    tagline: 'Inspect real frontend, backend & C code snippets and tap the exact broken line.',
    badge: 'DEBUGGING',
    track: ['core', 'frontend', 'backend'],
    metricUnit: 'SOLVED',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2l1.88 1.88M14.12 3.88L16 2M9 7.13v-1a3 3 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6Z"/><path d="M12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4"/></svg>`,
    ctor: BugGame,
  },
  {
    id: 'csslab',
    name: 'CSS Layout Lab',
    tagline: 'Visual frontend arena — match Flexbox, Grid, Subgrid & cascade rules to live previews.',
    badge: 'FRONTEND',
    track: ['frontend'],
    metricUnit: 'MATCHED',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>`,
    ctor: CssLabGame,
  },
  {
    id: 'http',
    name: 'API & HTTP Reflex',
    tagline: 'Backend wire mastery — status codes, REST idempotency, caching, CORS & auth.',
    badge: 'BACKEND',
    track: ['backend'],
    metricUnit: 'ROUTED',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,
    ctor: HttpGame,
  },
  {
    id: 'output',
    name: 'Trace Output',
    tagline: 'Mentally execute tricky code snippets and predict the exact runtime result.',
    badge: 'RUNTIME',
    track: ['core', 'frontend', 'backend'],
    metricUnit: 'TRACED',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    ctor: OutputGame,
  },
  {
    id: 'regex',
    name: 'Regex Lab',
    tagline: 'Toggle every test string matching real-world validation, boundary & lookahead patterns.',
    badge: 'FULL-STACK',
    track: ['core', 'frontend', 'backend'],
    metricUnit: 'MATCHED',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="17" r="2.5"/><path d="M16 4v10M11.67 6.5l8.66 5M20.33 6.5l-8.66 5"/></svg>`,
    ctor: RegexGame,
  },
  {
    id: 'sysdesign',
    name: 'System Design Triage',
    tagline: 'On-call incident diagnosis — N+1 queries, cache stampedes, queues & Core Web Vitals.',
    badge: 'ARCHITECTURE',
    track: ['backend', 'frontend'],
    metricUnit: 'RESOLVED',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="6" rx="1.5"/><rect x="2" y="15" width="20" height="6" rx="1.5"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/><path d="M12 9v6"/></svg>`,
    ctor: SysDesignGame,
  },
  {
    id: 'bigo',
    name: 'Big-O Radar',
    tagline: 'Classify algorithm, SQL query plan, C memory & React rendering complexity.',
    badge: 'ALGORITHMS',
    track: ['backend', 'core'],
    metricUnit: 'ANALYZED',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 17c3 0 6-2 8-6s3-6 4-7"/></svg>`,
    ctor: BigOGame,
  },
  {
    id: 'scramble',
    name: 'Syntax Scramble',
    tagline: 'Rebuild shuffled functions in execution order — dodge subtle decoys on Hard.',
    badge: 'LOGIC',
    track: ['core', 'frontend', 'backend'],
    metricUnit: 'BUILT',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
    ctor: ScrambleGame,
  },
  {
    id: 'fill',
    name: 'Code Fill Blitz',
    tagline: 'Complete the missing keyword, operator, or standard library idiom across 13 languages.',
    badge: 'IDIOMS',
    track: ['core', 'frontend', 'backend'],
    metricUnit: 'MATCHED',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    ctor: FillGame,
  },
];

class MechaTechApp {
  constructor() {
    this.state = this.loadState();
    this.hubCategory = 'all';
    this.activeGameId = null;
    this.activeInstance = null;
    this.displayedScore = this.state.score;
    this.scoreAnimRaf = null;

    this.initKeyboardStability();
    fx.init();
    this.applyTheme();
    sound.setEnabled(this.state.soundEnabled);

    this.cacheDom();
    this.bindEvents();
    this.renderThemeMenu();
    this.renderLanguageUI();
    this.renderDifficultyUI();
    this.renderTimerControls();
    this.renderCategoryTabs();
    this.renderHubCards();
    this.renderHud();
  }

  loadState() {
    const fallback = {
      languages: new Set(LANGUAGES.map((l) => l.id)),
      difficulty: 'medium',
      timerEnabled: true,
      timerCustomSec: 0, // 0 = Auto (per difficulty)
      score: 0,
      streak: 0,
      bestWpm: { easy: 0, medium: 0, hard: 0 },
      bests: {
        bugs: 0, output: 0, bigo: 0, scramble: 0, fill: 0,
        http: 0, csslab: 0, regex: 0, sysdesign: 0,
        hacking: 0, ai: 0, gk: 0,
      },
      soundEnabled: true,
      theme: 'default-dark',
    };
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return fallback;
      const validIds = new Set(LANGUAGES.map((l) => l.id));
      const langs = Array.isArray(raw.languages)
        ? raw.languages.filter((id) => validIds.has(id))
        : [];
      const rawBestWpm = raw.bestWpm && typeof raw.bestWpm === 'object' ? raw.bestWpm : {};
      const bestWpm = {};
      for (const k of Object.keys(fallback.bestWpm)) {
        const val = Object.prototype.hasOwnProperty.call(rawBestWpm, k) ? rawBestWpm[k] : fallback.bestWpm[k];
        bestWpm[k] = Math.max(0, Math.floor(Number(val) || 0));
      }
      const rawBests = raw.bests && typeof raw.bests === 'object' ? raw.bests : {};
      const bests = {};
      for (const k of Object.keys(fallback.bests)) {
        const val = Object.prototype.hasOwnProperty.call(rawBests, k) ? rawBests[k] : fallback.bests[k];
        bests[k] = Math.max(0, Math.floor(Number(val) || 0));
      }
      return {
        languages: new Set(langs.length > 0 ? langs : LANGUAGES.map((l) => l.id)),
        difficulty: ['easy', 'medium', 'hard'].includes(raw.difficulty) ? raw.difficulty : 'medium',
        timerEnabled: raw.timerEnabled !== false,
        timerCustomSec: Math.max(0, Math.floor(Number(raw.timerCustomSec) || 0)),
        score: Math.max(0, Math.floor(Number(raw.score) || 0)),
        streak: Math.max(0, Math.floor(Number(raw.streak) || 0)),
        bestWpm,
        bests,
        soundEnabled: raw.soundEnabled !== false,
        theme: typeof raw.theme === 'string' && Object.prototype.hasOwnProperty.call(THEME_MAP, raw.theme) ? raw.theme : 'default-dark',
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
          timerEnabled: this.state.timerEnabled,
          timerCustomSec: this.state.timerCustomSec,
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

  resolveRoundTime(defaultSec) {
    if (!this.state.timerEnabled) return 0;
    if (this.state.timerCustomSec > 0) return this.state.timerCustomSec;
    return defaultSec > 0 ? defaultSec : 35;
  }

  setLangBadge(el, langId) {
    if (!el) return;
    const meta = LANGUAGE_MAP[langId];
    if (!meta) {
      el.textContent = langId;
      return;
    }
    el.innerHTML = `<span class="lang-svg sm">${meta.logo}</span><span>${meta.name}</span>`;
  }

  cacheDom() {
    this.els = {
      brandBtn: document.getElementById('brand-home'),
      langModalBtn: document.getElementById('lang-modal-trigger'),
      langSummary: document.getElementById('lang-summary-text'),
      hudReadout: document.querySelector('.hud-readout'),
      hudScore: document.getElementById('hud-score'),
      hudStreak: document.getElementById('hud-streak'),
      soundBtn: document.getElementById('sound-toggle'),
      themeTrigger: document.getElementById('theme-toggle'),
      themeMenu: document.getElementById('theme-menu'),

      hubView: document.getElementById('hub-view'),
      hubLangFront: document.getElementById('hub-lang-front'),
      hubLangBack: document.getElementById('hub-lang-back'),
      hubPresetBar: document.getElementById('hub-preset-bar'),
      hubDiffBar: document.getElementById('hub-diff-bar'),
      hubTimerToggle: document.getElementById('hub-timer-toggle'),
      hubTimerSelect: document.getElementById('hub-timer-select'),
      hubCatBar: document.getElementById('hub-cat-bar'),
      hubGrid: document.getElementById('hub-games-grid'),
      ctaTyping: document.getElementById('cta-start-typing'),
      ctaRandom: document.getElementById('cta-quick-play'),

      gameView: document.getElementById('game-view'),
      backBtn: document.getElementById('back-to-hub'),
      gameTitle: document.getElementById('ws-game-title'),
      gameSub: document.getElementById('ws-game-sub'),
      wsDiffBar: document.getElementById('ws-diff-bar'),
      wsTimerToggle: document.getElementById('ws-timer-toggle'),
      wsTimerSelect: document.getElementById('ws-timer-select'),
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

    // Theme dropdown menu
    this.els.themeTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = this.els.themeMenu.classList.contains('hidden');
      this.els.themeMenu.classList.toggle('hidden', !willOpen);
      this.els.themeTrigger.setAttribute('aria-expanded', String(willOpen));
    });
    document.addEventListener('click', (e) => {
      if (
        !this.els.themeMenu.classList.contains('hidden') &&
        !this.els.themeMenu.contains(e.target) &&
        !this.els.themeTrigger.contains(e.target)
      ) {
        this.els.themeMenu.classList.add('hidden');
        this.els.themeTrigger.setAttribute('aria-expanded', 'false');
      }
    });

    // Global Timer ON/OFF + Custom Duration bindings (Hub & Workspace synced!)
    const handleTimerToggle = () => {
      this.state.timerEnabled = !this.state.timerEnabled;
      sound.keyClick(this.state.timerEnabled ? 120 : -60);
      this.saveState();
      this.renderTimerControls();
      this.notifyActiveGameConfig();
    };
    const handleTimerSelect = (e) => {
      this.state.timerCustomSec = Number(e.target.value) || 0;
      if (!this.state.timerEnabled) this.state.timerEnabled = true;
      sound.keyClick(90);
      this.saveState();
      this.renderTimerControls();
      this.notifyActiveGameConfig();
    };

    this.els.hubTimerToggle.addEventListener('click', handleTimerToggle);
    this.els.wsTimerToggle.addEventListener('click', handleTimerToggle);
    this.els.hubTimerSelect.addEventListener('change', handleTimerSelect);
    this.els.wsTimerSelect.addEventListener('change', handleTimerSelect);

    // Language drawer
    this.els.langModalBtn.addEventListener('click', () => this.toggleLangDrawer(true));
    this.els.langDrawerClose.addEventListener('click', () => this.toggleLangDrawer(false));
    this.els.langDrawerBackdrop.addEventListener('click', (e) => {
      if (e.target === this.els.langDrawerBackdrop) this.toggleLangDrawer(false);
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!this.els.langDrawerBackdrop.classList.contains('hidden')) {
          this.toggleLangDrawer(false);
        }
        if (!this.els.themeMenu.classList.contains('hidden')) {
          this.els.themeMenu.classList.add('hidden');
          this.els.themeTrigger.setAttribute('aria-expanded', 'false');
        }
      }
    });
  }

  applyTheme() {
    const theme = Object.prototype.hasOwnProperty.call(THEME_MAP, this.state.theme)
      ? THEME_MAP[this.state.theme]
      : THEMES[0];
    const root = document.documentElement;
    root.setAttribute('data-theme-id', theme.id);
    for (const [prop, val] of Object.entries(theme.vars)) {
      root.style.setProperty(prop, val);
    }
    fx.setThemeColors(theme.particleRgb, theme.particleRgb2);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme.vars['--bg']);
  }

  renderThemeMenu() {
    this.els.themeMenu.innerHTML = THEMES.map((t) => {
      const active = t.id === this.state.theme;
      return `
        <button class="theme-option ${active ? 'active' : ''}" type="button" data-theme-id="${t.id}" role="menuitemradio" aria-checked="${active}">
          <span class="theme-opt-left">
            <span class="theme-swatch" style="background:${t.vars['--bg']}; border-color:${t.vars['--accent']}"></span>
            <span>${t.name}</span>
          </span>
          <span class="theme-check">${active ? '✓' : ''}</span>
        </button>`;
    }).join('');

    this.els.themeMenu.querySelectorAll('.theme-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.state.theme = btn.dataset.themeId;
        this.applyTheme();
        this.saveState();
        this.renderThemeMenu();
        this.els.themeMenu.classList.add('hidden');
        this.els.themeTrigger.setAttribute('aria-expanded', 'false');
        sound.keyClick(110);
        const t = Object.prototype.hasOwnProperty.call(THEME_MAP, this.state.theme)
          ? THEME_MAP[this.state.theme]
          : null;
        if (t) this.showToast(`Theme: ${t.name}`);
      });
    });
  }

  renderTimerControls() {
    const on = this.state.timerEnabled;
    const custom = this.state.timerCustomSec;

    const optionsHtml = TIMER_DURATIONS.map(
      (d) => `<option value="${d.val}" ${custom === d.val ? 'selected' : ''}>${d.label}</option>`
    ).join('');

    [this.els.hubTimerToggle, this.els.wsTimerToggle].forEach((btn) => {
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.textContent = on ? 'Timer: ON' : 'Timer: OFF';
    });

    [this.els.hubTimerSelect, this.els.wsTimerSelect].forEach((sel) => {
      sel.innerHTML = optionsHtml;
      sel.disabled = !on;
    });
  }

  notifyActiveGameConfig() {
    if (this.activeInstance && typeof this.activeInstance.onConfigChange === 'function') {
      this.activeInstance.onConfigChange();
    }
  }

  initKeyboardStability() {
    const root = document.documentElement;
    let lockedWidth = window.innerWidth;
    let savedScrollY = window.scrollY || 0;
    let restoreTimer = null;
    let focusActive = false;

    const isInputEl = (el) =>
      !!(
        el &&
        (el.tagName === 'INPUT' ||
          el.tagName === 'TEXTAREA' ||
          el.tagName === 'SELECT' ||
          el.isContentEditable)
      );

    const lockViewportHeight = () => {
      const vh = window.innerHeight * 0.01;
      if (vh > 0) root.style.setProperty('--stable-vh', `${vh}px`);
    };

    lockViewportHeight();

    window.addEventListener(
      'resize',
      () => {
        const w = window.innerWidth;
        if (Math.abs(w - lockedWidth) >= 2) {
          lockedWidth = w;
          lockViewportHeight();
        } else if (!focusActive && !isInputEl(document.activeElement)) {
          lockViewportHeight();
        }
      },
      { passive: true }
    );

    window.addEventListener(
      'orientationchange',
      () => {
        setTimeout(() => {
          lockedWidth = window.innerWidth;
          lockViewportHeight();
        }, 220);
      },
      { passive: true }
    );

    document.addEventListener('focusin', (e) => {
      if (!isInputEl(e.target)) return;
      clearTimeout(restoreTimer);
      if (!focusActive) {
        savedScrollY = window.scrollY || window.pageYOffset || 0;
      }
      focusActive = true;
      root.classList.add('kb-open');
      if (e.target.classList?.contains('typing-hidden-input')) {
        requestAnimationFrame(() => {
          if (Math.abs((window.scrollY || 0) - savedScrollY) > 4) {
            window.scrollTo(0, savedScrollY);
          }
        });
      }
    });

    document.addEventListener('focusout', (e) => {
      if (!isInputEl(e.target)) return;
      clearTimeout(restoreTimer);
      restoreTimer = setTimeout(() => {
        if (isInputEl(document.activeElement)) return;
        focusActive = false;
        root.classList.remove('kb-open');
        const maxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const targetY = Math.max(0, Math.min(savedScrollY, maxScroll));
        if (
          window.scrollX !== 0 ||
          window.scrollY < 0 ||
          window.scrollY > maxScroll ||
          Math.abs((window.scrollY || 0) - targetY) > 2
        ) {
          window.scrollTo(0, targetY);
        }
      }, 120);
    });

    if (window.visualViewport) {
      window.visualViewport.addEventListener(
        'scroll',
        () => {
          if (window.scrollX !== 0) {
            window.scrollTo(0, window.scrollY || 0);
          }
        },
        { passive: true }
      );
    }
  }

  toggleLangDrawer(open) {
    this.els.langDrawerBackdrop.classList.toggle('hidden', !open);
    if (open) {
      this.els.langDrawerClose.focus({ preventScroll: true });
    }
  }

  showToast(message) {
    this.els.toast.textContent = message;
    this.els.toast.classList.remove('hidden');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.els.toast.classList.add('hidden');
    }, 1900);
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
    this.notifyActiveGameConfig();
  }

  setDifficulty(diffId) {
    if (this.state.difficulty === diffId) return;
    this.state.difficulty = diffId;
    sound.keyClick(100);
    this.saveState();
    this.renderDifficultyUI();
    this.renderHubCards();
    this.notifyActiveGameConfig();
  }

  renderLanguageUI() {
    const active = Array.from(this.state.languages);
    if (active.length === LANGUAGES.length) {
      this.els.langSummary.textContent = `All ${LANGUAGES.length} Langs`;
    } else if (active.length <= 2) {
      this.els.langSummary.textContent = active.map((id) => LANGUAGE_MAP[id].short).join(' + ');
    } else {
      this.els.langSummary.textContent = `${active.length} Langs`;
    }

    const frontLangs = LANGUAGES.filter((l) => l.category === 'frontend');
    const backLangs = LANGUAGES.filter((l) => l.category === 'backend');

    const renderChips = (el, list) => {
      el.innerHTML = list
        .map((l) => {
          const on = this.state.languages.has(l.id);
          return `
            <button class="lang-chip ${on ? 'active' : ''}" type="button" data-lang="${l.id}" aria-pressed="${on}">
              <span class="lang-svg">${l.logo}</span>
              <span>${l.name}</span>
            </button>`;
        })
        .join('');
      el.querySelectorAll('.lang-chip').forEach((btn) => {
        btn.addEventListener('click', () => this.toggleLanguage(btn.dataset.lang));
      });
    };

    renderChips(this.els.hubLangFront, frontLangs);
    renderChips(this.els.hubLangBack, backLangs);

    const renderPresets = (container) => {
      container.innerHTML = LANGUAGE_PRESETS.map((p) => {
        const isMatch =
          p.langs.length === this.state.languages.size &&
          p.langs.every((id) => this.state.languages.has(id));
        return `<button class="btn btn-ghost btn-xs preset-btn ${isMatch ? 'active' : ''}" type="button" data-preset="${p.id}">${p.label}</button>`;
      }).join('');
      container.querySelectorAll('.preset-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const p = LANGUAGE_PRESETS.find((x) => x.id === btn.dataset.preset);
          if (p) this.applyPreset(p.langs);
        });
      });
    };
    renderPresets(this.els.hubPresetBar);
    renderPresets(this.els.langPresetRow);

    const buildDrawerGroup = (title, list) => `
      <div class="lang-group-head">${title}</div>
      ${list
        .map((l) => {
          const on = this.state.languages.has(l.id);
          return `
            <div class="lang-row ${on ? 'active' : ''}">
              <button class="lang-row-toggle" type="button" data-lang="${l.id}" aria-pressed="${on}">
                <span class="lang-check">${on ? '✓' : ''}</span>
                <span class="lang-svg">${l.logo}</span>
                <span class="lang-row-name">${l.name}</span>
                <span class="lang-row-ext">${l.ext}</span>
              </button>
              <button class="lang-solo-btn" type="button" data-solo="${l.id}" title="Use only ${l.name}">Only</button>
            </div>`;
        })
        .join('')}
    `;

    this.els.langCheckboxGrid.innerHTML =
      buildDrawerGroup('Frontend', frontLangs) + buildDrawerGroup('Backend & Systems', backLangs);

    this.els.langCheckboxGrid.querySelectorAll('.lang-row-toggle').forEach((btn) => {
      btn.addEventListener('click', () => this.toggleLanguage(btn.dataset.lang));
    });
    this.els.langCheckboxGrid.querySelectorAll('.lang-solo-btn').forEach((btn) => {
      btn.addEventListener('click', () => this.soloLanguage(btn.dataset.solo));
    });

    this.els.langDrawerNote.textContent =
      active.length === 1
        ? `Focused on ${LANGUAGE_MAP[active[0]].name}. Tap others to mix multiple languages.`
        : `Mixing ${active.length} of ${LANGUAGES.length} languages across code games.`;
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

  renderCategoryTabs() {
    this.els.hubCatBar.innerHTML = GAME_CATEGORIES.map(
      (c) => `
        <button class="cat-tab ${this.hubCategory === c.id ? 'active' : ''}" type="button" data-cat="${c.id}">
          ${c.label}
        </button>`
    ).join('');
    this.els.hubCatBar.querySelectorAll('.cat-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (this.hubCategory === btn.dataset.cat) return;
        this.hubCategory = btn.dataset.cat;
        sound.keyClick(90);
        this.renderCategoryTabs();
        this.renderHubCards();
      });
    });
  }

  renderHubCards() {
    const diff = this.state.difficulty;
    const filtered =
      this.hubCategory === 'all'
        ? GAME_CATALOG
        : GAME_CATALOG.filter((g) => g.track.includes(this.hubCategory));

    this.els.hubGrid.innerHTML = filtered
      .map((g, idx) => {
        const bestVal = Number(
          g.id === 'typing' ? this.state.bestWpm[diff] : this.state.bests[g.id]
        ) || 0;
        return `
          <button class="game-card card-stagger ${g.id === 'typing' ? 'featured' : ''}" style="--stagger:${idx}" type="button" data-game="${g.id}">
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
      })
      .join('');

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
    const activeTab = this.els.wsQuickSwitch.querySelector('.qs-tab.active');
    if (activeTab) {
      const nav = this.els.wsQuickSwitch;
      const targetLeft = Math.max(
        0,
        activeTab.offsetLeft - (nav.clientWidth - activeTab.offsetWidth) / 2
      );
      nav.scrollTo({ left: targetLeft, behavior: 'smooth' });
    }
  }

  renderHud() {
    this.els.hudScore.textContent = String(Math.round(this.displayedScore));
    this.els.hudStreak.textContent = String(this.state.streak);
    this.els.hudReadout.classList.toggle('streak-hot', this.state.streak >= 3);
    this.els.soundBtn.setAttribute('aria-pressed', String(this.state.soundEnabled));
    this.els.soundBtn.title = this.state.soundEnabled ? 'Mute sound' : 'Enable sound';
    this.els.soundBtn.innerHTML = this.state.soundEnabled
      ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`;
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

  addScore(points, bumpStreak = true, anchorEl = null) {
    if (bumpStreak) this.state.streak += 1;
    const streakBonus = Math.min(100, Math.max(0, (this.state.streak - 1) * 10));
    const totalAdded = points + streakBonus;
    this.state.score += totalAdded;
    this.saveState();
    this.els.hudStreak.textContent = String(this.state.streak);
    this.els.hudReadout.classList.toggle('streak-hot', this.state.streak >= 3);
    this.animateScoreTo(this.state.score);

    if (anchorEl && anchorEl.getBoundingClientRect) {
      const r = anchorEl.getBoundingClientRect();
      fx.burst(r.left + r.width * 0.5, r.top + r.height * 0.5, { count: 14, speed: 200 });
    } else {
      fx.burst(window.innerWidth * 0.5, 180, { count: 14, speed: 210 });
    }
    fx.floatPoints(`+${totalAdded}`, anchorEl || this.els.hudReadout);
    if (this.state.streak > 0 && this.state.streak % 5 === 0) {
      fx.celebrate();
      this.showToast(`${this.state.streak}× Streak!`);
    }
  }

  resetStreak() {
    this.state.streak = 0;
    this.saveState();
    this.els.hudStreak.textContent = '0';
    this.els.hudReadout.classList.remove('streak-hot');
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
    this.els.hubView.classList.remove('view-enter');
    void this.els.hubView.offsetWidth;
    this.els.hubView.classList.add('view-enter');
    this.renderHubCards();
    window.scrollTo(0, 0);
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
    this.els.gameView.classList.remove('view-enter');
    void this.els.gameView.offsetWidth;
    this.els.gameView.classList.add('view-enter');

    this.els.gameTitle.textContent = meta.name;
    this.els.gameSub.textContent = meta.tagline;
    this.renderQuickSwitcher();
    this.renderTimerControls();

    this.activeInstance = new meta.ctor(this);
    this.activeInstance.mount(this.els.wsStage);
    window.scrollTo(0, 0);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__mechatech = new MechaTechApp();
});
