import { useEffect, useRef, useState } from 'react';
import { WEDDING } from '@/config/site';
import { useLang } from '@/lib/lang';
import { TiltCard, Reveal } from '@/lib/ui';
import { Filigree } from './Ornaments';

/** Canvas of ~500 crimson petals forming a heart; brush to scatter & reveal. */
export default function PetalReveal() {
  const { t, pick } = useLang();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [pct, setPct] = useState(100);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 340;
    const H = 380;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    canvas.style.width = '100%';
    canvas.style.aspectRatio = `${W}/${H}`;
    ctx.scale(dpr, dpr);

    // Heart-shaped target positions
    const pts: { x: number; y: number }[] = [];
    const cx = W / 2;
    const cy = H / 2 - 10;
    const scale = 8.4;
    while (pts.length < 500) {
      const tt = Math.random() * Math.PI * 2;
      // heart curve, filled by random radius
      const rr = Math.sqrt(Math.random());
      const hx = 16 * Math.pow(Math.sin(tt), 3);
      const hy =
        -(13 * Math.cos(tt) - 5 * Math.cos(2 * tt) - 2 * Math.cos(3 * tt) - Math.cos(4 * tt));
      pts.push({ x: cx + hx * scale * rr, y: cy + hy * scale * rr });
    }

    interface P {
      hx: number;
      hy: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
      rot: number;
      vr: number;
      size: number;
      hue: number;
      life: number;
    }

    const petals: P[] = pts.map((p) => ({
      hx: p.x,
      hy: p.y,
      x: p.x + (Math.random() - 0.5) * 40,
      y: p.y - 140 - Math.random() * 160,
      vx: 0,
      vy: 0,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.02,
      size: 4.5 + Math.random() * 3.5,
      hue: Math.random(),
      life: 0,
    }));

    let brushed = false;
    let raf = 0;
    let scattered = 0;

    const drawPetal = (p: P, alpha: number) => {
      if (alpha <= 0) return;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = alpha;
      const g =
        p.hue > 0.8
          ? '#d4af37'
          : p.hue > 0.4
            ? '#a41b38'
            : '#7d1229';
      ctx.fillStyle = g;
      // teardrop rose petal with a soft highlight vein
      ctx.beginPath();
      ctx.moveTo(-p.size, 0);
      ctx.quadraticCurveTo(-p.size * 0.2, -p.size * 0.95, p.size, 0);
      ctx.quadraticCurveTo(-p.size * 0.2, p.size * 0.95, -p.size, 0);
      ctx.fill();
      ctx.globalAlpha = alpha * 0.25;
      ctx.strokeStyle = '#ffd7de';
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(-p.size * 0.7, 0);
      ctx.lineTo(p.size * 0.6, 0);
      ctx.stroke();
      ctx.restore();
    };

    let lastPct = 100;
    let finished = false;
    let stopAt = 0;

    const tick = () => {
      // Skip drawing while off-screen to save battery
      const r = canvas.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) {
        raf = requestAnimationFrame(tick);
        return;
      }
      ctx.clearRect(0, 0, W, H);
      scattered = 0;
      for (const p of petals) {
        if (p.life > 0) {
          p.life += 1;
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.985;
          p.vy *= 0.985;
          p.rot += p.vr * 3;
          if (p.life > 130) scattered++;
        } else {
          // spring toward heart position
          p.x += (p.hx - p.x) * 0.055;
          p.y += (p.hy - p.y) * 0.055;
          p.rot += p.vr;
        }
        drawPetal(p, p.life > 90 ? 1 - (p.life - 90) / 40 : 1);
      }

      if (brushed) {
        const next = Math.round(100 - (scattered / petals.length) * 100);
        if (next !== lastPct) {
          lastPct = next;
          setPct(next);
        }
        if (!finished && scattered > petals.length * 0.55) {
          finished = true;
          stopAt = performance.now() + 1500;
          // blow every remaining petal away for a satisfying finish
          for (const p of petals) {
            if (p.life === 0) {
              const a = Math.atan2(p.y - H / 2, p.x - W / 2);
              p.vx = Math.cos(a) * (6 + Math.random() * 6);
              p.vy = Math.sin(a) * (6 + Math.random() * 6) - 2;
              p.vr = (Math.random() - 0.5) * 0.1;
              p.life = 1;
            }
          }
          setDone(true);
        }
      }
      if (finished && performance.now() > stopAt) {
        ctx.clearRect(0, 0, W, H);
        return; // animation complete — stop the loop
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    const scatterFrom = (mx: number, my: number) => {
      if (finished) return;
      brushed = true;
      for (const p of petals) {
        const dx = p.x - mx;
        const dy = p.y - my;
        const d = Math.hypot(dx, dy);
        if (d < 60) {
          const f = (60 - d) / 60;
          p.vx = (dx / (d || 1)) * f * 14 + (Math.random() - 0.5) * 3;
          p.vy = (dy / (d || 1)) * f * 14 + (Math.random() - 0.5) * 3 - 1.5;
          p.life = 1;
        }
      }
    };

    let dragging = false;
    const pos = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - r.left) / r.width) * W,
        y: ((e.clientY - r.top) / r.height) * H,
      };
    };
    const down = (e: PointerEvent) => {
      dragging = true;
      canvas.setPointerCapture?.(e.pointerId);
      const p = pos(e);
      scatterFrom(p.x, p.y);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const p = pos(e);
      scatterFrom(p.x, p.y);
    };
    const up = () => {
      dragging = false;
    };
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
  }, []);

  return (
    <TiltCard className="mx-auto w-full">
      <div className="card-cream relative overflow-hidden rounded-2xl p-6 text-center">
        <Filigree />
        <Reveal>
          <p className="text-[10px] font-semibold uppercase tracking-[0.45em] text-crimson">
            {t('A Little Magic', 'एक छोटा जादू')}
          </p>
        </Reveal>

        <div className="relative mx-auto mt-4 w-full max-w-[340px]">
          {/* Embossed under-card */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-gold/40 bg-[#fbf1e2] p-6 text-center transition-opacity duration-700"
            style={{
              // fades in progressively as petals are brushed away
              opacity: done ? 1 : Math.min(0.85, (100 - pct) / 60),
              boxShadow: 'inset 0 0 0 6px #fbf1e2, inset 0 0 0 7px rgba(212,175,55,.35)',
              textShadow: '0 1px 0 rgba(255,255,255,.8), 0 -1px 0 rgba(110,13,37,.15)',
            }}
          >
            <span
              className="text-2xl leading-snug text-wine"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              {pick(WEDDING.wording.revealQuote)}
            </span>
            <span className="mt-3 text-[11px] tracking-[0.3em] text-gold">
              {WEDDING.dateShort}
            </span>
          </div>

          <canvas
            ref={canvasRef}
            aria-label={t('Brush the petals to reveal', 'पंखुड़ियों को सरकाकर खोलें')}
            className={`relative z-10 w-full touch-none ${
              done ? 'pointer-events-none' : 'cursor-pointer'
            }`}
          />
        </div>

        <p className="mt-3 text-[10px] uppercase tracking-[0.35em] text-charcoal/70">
          {done
            ? t('Beautifully revealed', 'अद्भुत रहस्योद्घाटन')
            : t('Brush the petals to reveal', 'पंखुड़ियों को सरकाकर खोलें')}
        </p>
        {!done && (
          <div className="mx-auto mt-2 h-1 w-32 overflow-hidden rounded-full bg-gold/20">
            <div
              className="h-full rounded-full bg-gold transition-all duration-300"
              style={{ width: `${100 - pct}%` }}
            />
          </div>
        )}
      </div>
    </TiltCard>
  );
}
