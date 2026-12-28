/* Gold & white stardust burst — used by the envelope seal and the footer finale. */

export function burst(canvas: HTMLCanvasElement, cx: number, cy: number, onDone?: () => void) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const W = window.innerWidth;
  const H = window.innerHeight;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const COLORS = ['#fff6d8', '#f3d98a', '#d4af37', '#ffffff', '#ffe3a1', '#f6c6cf'];
  const parts = Array.from({ length: 260 }, () => {
    const a = Math.random() * Math.PI * 2;
    const sp = 2 + Math.pow(Math.random(), 0.6) * 13;
    return {
      x: cx,
      y: cy,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 1.5,
      life: 0,
      max: 55 + Math.random() * 75,
      r: 0.8 + Math.random() * 2.6,
      c: COLORS[(Math.random() * COLORS.length) | 0],
      star: Math.random() < 0.28,
      tw: Math.random() * Math.PI * 2,
    };
  });

  let last = performance.now();
  const frame = (now: number) => {
    const step = Math.min((now - last) / 16.67, 3);
    last = now;
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    let alive = 0;
    for (const p of parts) {
      p.life += step;
      if (p.life > p.max) continue;
      alive++;
      p.vx *= Math.pow(0.965, step);
      p.vy = p.vy * Math.pow(0.965, step) + 0.09 * step;
      p.x += p.vx * step;
      p.y += p.vy * step;
      const k = 1 - p.life / p.max;
      const a = k * (0.65 + 0.35 * Math.sin(p.tw + p.life * 0.4));
      ctx.globalAlpha = Math.max(0, a);
      ctx.fillStyle = p.c;
      if (p.star) {
        const s = p.r * 3 * (0.6 + k * 0.6);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - s);
        ctx.quadraticCurveTo(p.x, p.y, p.x + s, p.y);
        ctx.quadraticCurveTo(p.x, p.y, p.x, p.y + s);
        ctx.quadraticCurveTo(p.x, p.y, p.x - s, p.y);
        ctx.quadraticCurveTo(p.x, p.y, p.x, p.y - s);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * (0.5 + k * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    if (alive) requestAnimationFrame(frame);
    else {
      ctx.clearRect(0, 0, W, H);
      onDone?.();
    }
  };
  requestAnimationFrame(frame);
}

/** Burst at a screen point on a temporary full-screen canvas (removed after). */
export function stardustAt(x: number, y: number) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas');
  Object.assign(c.style, {
    position: 'fixed',
    inset: '0',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: '45',
  });
  document.body.appendChild(c);
  burst(c, x, y, () => c.remove());
}
