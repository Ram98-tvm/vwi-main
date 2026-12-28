import { useEffect, useRef } from 'react';

/**
 * Desktop only: a delicate trail of gold dust follows the mouse.
 * Disabled on touch devices and for reduced-motion users; the animation loop
 * sleeps whenever there is nothing left to draw.
 */
export default function CursorSparkle() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();

    type P = { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number; c: string; star: boolean };
    const COLORS = ['#fff6d8', '#f3d98a', '#d4af37', '#ffe3a1'];
    const parts: P[] = [];
    let raf = 0;
    let last = { x: 0, y: 0 };

    const frame = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life++;
        if (p.life > p.max) {
          parts.splice(i, 1);
          continue;
        }
        p.vx *= 0.96;
        p.vy = p.vy * 0.96 + 0.035;
        p.x += p.vx;
        p.y += p.vy;
        const k = 1 - p.life / p.max;
        ctx.globalAlpha = k * 0.9;
        ctx.fillStyle = p.c;
        if (p.star) {
          const s = p.r * 2.6 * k + 0.6;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - s);
          ctx.quadraticCurveTo(p.x, p.y, p.x + s, p.y);
          ctx.quadraticCurveTo(p.x, p.y, p.x, p.y + s);
          ctx.quadraticCurveTo(p.x, p.y, p.x - s, p.y);
          ctx.quadraticCurveTo(p.x, p.y, p.x, p.y - s);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * k + 0.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = parts.length ? requestAnimationFrame(frame) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const dist = Math.hypot(e.clientX - last.x, e.clientY - last.y);
      last = { x: e.clientX, y: e.clientY };
      const n = Math.min(3, Math.floor(dist / 9) + (Math.random() < 0.5 ? 1 : 0));
      for (let i = 0; i < n && parts.length < 140; i++) {
        parts.push({
          x: e.clientX + (Math.random() - 0.5) * 6,
          y: e.clientY + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.6 - 0.2,
          life: 0,
          max: 26 + Math.random() * 30,
          r: 0.6 + Math.random() * 1.4,
          c: COLORS[(Math.random() * COLORS.length) | 0],
          star: Math.random() < 0.3,
        });
      }
      if (!raf) raf = requestAnimationFrame(frame);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', size);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', size);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[65] h-full w-full" />;
}
