/**
 * Shared utilities: deterministic-free shuffling, pool filtering, 60fps countdown loop.
 */

export function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Filter items by active language Set and difficulty ('easy' | 'medium' | 'hard').
 */
export function filterPool(items, activeLangs, difficulty) {
  const exact = items.filter(
    (item) => activeLangs.has(item.lang) && item.difficulty === difficulty
  );
  if (exact.length > 0) return exact;
  // Fallback if somehow empty
  const byLang = items.filter((item) => activeLangs.has(item.lang));
  return byLang.length > 0 ? byLang : items;
}

/**
 * Pick a random item from pool avoiding the recently played IDs.
 */
export function pickNextItem(pool, recentIds) {
  if (!pool || pool.length === 0) return null;
  const fresh = pool.filter((item) => !recentIds.includes(item.id));
  const candidates = fresh.length > 0 ? fresh : pool;
  const picked = candidates[Math.floor(Math.random() * candidates.length)];
  recentIds.push(picked.id);
  const maxRemember = Math.max(1, Math.min(pool.length - 1, 10));
  while (recentIds.length > maxRemember) recentIds.shift();
  return picked;
}

/**
 * Smooth 60 FPS requestAnimationFrame countdown timer.
 */
export class FrameTimer {
  constructor({ durationSec, onTick, onExpire }) {
    this.durationMs = durationSec * 1000;
    this.onTick = onTick;
    this.onExpire = onExpire;
    this.rafId = null;
    this.startTime = 0;
    this.running = false;
  }

  start() {
    this.stop();
    if (this.durationMs <= 0) {
      if (this.onTick) this.onTick(1, 0);
      return;
    }
    this.running = true;
    this.startTime = performance.now();
    const loop = (now) => {
      if (!this.running) return;
      const elapsed = now - this.startTime;
      const remaining = Math.max(0, this.durationMs - elapsed);
      const ratio = remaining / this.durationMs;
      if (this.onTick) this.onTick(ratio, remaining / 1000);
      if (remaining <= 0) {
        this.running = false;
        if (this.onExpire) this.onExpire();
        return;
      }
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    this.running = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
}

export function formatSeconds(sec) {
  const clamped = Math.max(0, sec);
  return clamped < 10 ? clamped.toFixed(1) + 's' : Math.ceil(clamped) + 's';
}
