/**
 * 60 FPS GPU-friendly visual effects engine:
 * - Pooled canvas micro-sparks (stops RAF automatically when idle -> 0% idle CPU)
 * - Floating +points popups
 * - Reduced-motion aware
 */

class FxEngine {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.particles = [];
    this.rafId = null;
    this.reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
    this.lastTime = 0;
  }

  init() {
    this.canvas = document.getElementById('fx-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize(), { passive: true });
  }

  resize() {
    if (!this.canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.floor(window.innerWidth * dpr);
    this.canvas.height = Math.floor(window.innerHeight * dpr);
    if (this.ctx) {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  burst(x = window.innerWidth * 0.5, y = window.innerHeight * 0.35, opts = {}) {
    if (this.reducedMotion || !this.ctx) return;
    const count = opts.count || 18;
    const colors = opts.colors || ['#f59e0b', '#fbbf24', '#22c55e', '#38bdf8'];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const speed = (opts.speed || 220) * (0.45 + Math.random() * 0.75);
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 65,
        size: 2.5 + Math.random() * 3,
        alpha: 1,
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
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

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
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        this.rafId = null;
      }
    };
    this.rafId = requestAnimationFrame(tick);
  }
}

export const fx = new FxEngine();
