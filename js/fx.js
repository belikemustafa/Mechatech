/**
 * 60 FPS GPU-friendly visual effects & immersive dark animated atmosphere engine:
 * 1. Background kinetic starlight & subtle drifting code glyphs (theme-reactive, pauses when tab hidden)
 * 2. Pooled spark burst canvas (idles at 0% CPU when empty)
 * 3. Floating +points popups & micro-shake helpers
 */

const GLYPHS = ['{ }', '/>', '01', '=>', 'λ', '::', '&&', '[]', '#!'];

class FxEngine {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.particles = [];
    this.rafId = null;

    this.bgCanvas = null;
    this.bgCtx = null;
    this.bgNodes = [];
    this.bgRaf = null;
    this.bgLast = 0;
    this.themeRgb1 = '245, 158, 11';
    this.themeRgb2 = '56, 189, 248';

    this.motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)') || null;
    this.reducedMotion = this.motionQuery?.matches || false;
    this.lastTime = 0;
    this.lastWidth = window.innerWidth;
    this.viewW = window.innerWidth;
    this.viewH = window.innerHeight;
  }

  init() {
    this.canvas = document.getElementById('fx-canvas');
    if (this.canvas) {
      this.ctx = this.canvas.getContext('2d');
    }
    this.bgCanvas = document.getElementById('bg-canvas');
    if (this.bgCanvas) {
      this.bgCtx = this.bgCanvas.getContext('2d');
    }
    this.resize(true);
    window.addEventListener('resize', () => this.onWindowResize(), { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.stopBgLoop();
      } else {
        this.startBgLoop();
      }
    });
    this.motionQuery?.addEventListener?.('change', (ev) => {
      this.reducedMotion = ev.matches;
      if (this.reducedMotion) {
        this.stopBgLoop();
        if (this.bgCtx) this.bgCtx.clearRect(0, 0, this.viewW, this.viewH);
      } else if (!document.hidden) {
        this.startBgLoop();
      }
    });
    this.seedBgNodes();
    this.startBgLoop();
  }

  setThemeColors(rgb1, rgb2) {
    if (rgb1) this.themeRgb1 = rgb1;
    if (rgb2) this.themeRgb2 = rgb2;
  }

  onWindowResize() {
    const active = document.activeElement;
    const isInputFocused = !!(
      active &&
      (active.tagName === 'INPUT' ||
        active.tagName === 'TEXTAREA' ||
        active.tagName === 'SELECT' ||
        active.isContentEditable)
    );
    const w = window.innerWidth;
    // Ignore height-only resizes caused by mobile virtual keyboard open/close
    if (isInputFocused && Math.abs(w - this.lastWidth) < 2) {
      return;
    }
    this.resize(false);
  }

  resize(force = false) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (!force && Math.abs(w - this.lastWidth) < 2 && Math.abs(h - this.viewH) < 2) {
      return;
    }
    this.lastWidth = w;
    this.viewW = w;
    this.viewH = h;
    if (this.canvas && this.ctx) {
      this.canvas.width = Math.floor(w * dpr);
      this.canvas.height = Math.floor(h * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    if (this.bgCanvas && this.bgCtx) {
      this.bgCanvas.width = Math.floor(w * dpr);
      this.bgCanvas.height = Math.floor(h * dpr);
      this.bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  seedBgNodes() {
    if (!this.bgCanvas) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const isMobile = w < 640;
    const dotCount = isMobile ? 20 : 34;
    const glyphCount = isMobile ? 6 : 11;
    this.bgNodes = [];

    for (let i = 0; i < dotCount; i++) {
      this.bgNodes.push({
        kind: 'dot',
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 9,
        vy: -(5 + Math.random() * 11),
        r: 1 + Math.random() * 1.7,
        alpha: 0.1 + Math.random() * 0.2,
        alt: i % 2 === 1,
        phase: Math.random() * Math.PI * 2,
      });
    }
    for (let i = 0; i < glyphCount; i++) {
      this.bgNodes.push({
        kind: 'glyph',
        text: GLYPHS[i % GLYPHS.length],
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 6,
        vy: -(4 + Math.random() * 8),
        size: 10 + Math.random() * 3,
        alpha: 0.045 + Math.random() * 0.055,
        alt: i % 2 === 0,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  startBgLoop() {
    if (this.reducedMotion || !this.bgCtx || this.bgRaf !== null) return;
    this.bgLast = performance.now();
    const tick = (now) => {
      if (document.hidden) {
        this.bgRaf = null;
        return;
      }
      const dt = Math.min(0.05, (now - this.bgLast) / 1000);
      this.bgLast = now;

      const ctx = this.bgCtx;
      const w = this.viewW || window.innerWidth;
      const h = this.viewH || window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < this.bgNodes.length; i++) {
        const n = this.bgNodes[i];
        n.phase += dt * 1.2;
        n.x += (n.vx + Math.sin(n.phase) * 3) * dt;
        n.y += n.vy * dt;

        if (n.y < -24) {
          n.y = h + 20;
          n.x = Math.random() * w;
        }
        if (n.x < -30) n.x = w + 24;
        if (n.x > w + 30) n.x = -24;

        const rgb = n.alt ? this.themeRgb2 : this.themeRgb1;
        const pulse = 0.72 + 0.28 * Math.sin(n.phase);

        if (n.kind === 'dot') {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${(n.alpha * pulse).toFixed(3)})`;
          ctx.fill();
        } else {
          ctx.font = `600 ${n.size}px "JetBrains Mono", monospace`;
          ctx.fillStyle = `rgba(${rgb}, ${(n.alpha * pulse).toFixed(3)})`;
          ctx.fillText(n.text, n.x, n.y);
        }
      }

      this.bgRaf = requestAnimationFrame(tick);
    };
    this.bgRaf = requestAnimationFrame(tick);
  }

  stopBgLoop() {
    if (this.bgRaf !== null) {
      cancelAnimationFrame(this.bgRaf);
      this.bgRaf = null;
    }
  }

  burst(x = window.innerWidth * 0.5, y = window.innerHeight * 0.35, opts = {}) {
    if (this.reducedMotion || !this.ctx) return;
    const count = opts.count || 18;
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#f59e0b';
    const good = getComputedStyle(document.documentElement).getPropertyValue('--good').trim() || '#22c55e';
    const colors = opts.colors || [accent, good, '#38bdf8', '#ffffff'];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const speed = (opts.speed || 220) * (0.45 + Math.random() * 0.75);
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 65,
        size: 2.5 + Math.random() * 3,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.32,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 8,
      });
    }
    this.startLoop();
  }

  celebrate() {
    if (this.reducedMotion) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.burst(w * 0.28, h * 0.32, { count: 16, speed: 260 });
    this.burst(w * 0.72, h * 0.32, { count: 16, speed: 260 });
  }

  floatPoints(text, anchorEl = null) {
    if (this.reducedMotion) return;
    const pop = document.createElement('div');
    pop.className = 'float-points';
    pop.textContent = text;
    let x = window.innerWidth * 0.5;
    let y = 76;
    if (anchorEl && anchorEl.getBoundingClientRect) {
      const r = anchorEl.getBoundingClientRect();
      x = r.left + r.width * 0.5;
      y = r.top;
    }
    pop.style.left = `${Math.round(x)}px`;
    pop.style.top = `${Math.round(y)}px`;
    document.body.appendChild(pop);
    pop.addEventListener('animationend', () => pop.remove(), { once: true });
    setTimeout(() => pop.remove(), 950);
  }

  shake(el) {
    if (this.reducedMotion || !el) return;
    el.classList.remove('anim-shake');
    void el.offsetWidth;
    el.classList.add('anim-shake');
  }

  startLoop() {
    if (this.rafId !== null) return;
    this.lastTime = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - this.lastTime) / 1000);
      this.lastTime = now;

      const ctx = this.ctx;
      const cw = this.viewW || window.innerWidth;
      const ch = this.viewH || window.innerHeight;
      ctx.clearRect(0, 0, cw, ch);

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          this.particles.splice(i, 1);
          continue;
        }
        p.vy += 420 * dt;
        p.vx *= 0.985;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;
        const progress = p.life / p.maxLife;
        const alpha = 1 - progress * progress;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size * 0.5, -p.size * 0.5, p.size, p.size * 0.65);
        ctx.restore();
      }

      if (this.particles.length > 0) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, cw, ch);
        this.rafId = null;
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }
}

export const fx = new FxEngine();
