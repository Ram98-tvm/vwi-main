import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { WEDDING, LOGO } from '@/config/site';
import { useLang } from '@/lib/lang';
import { burst } from '@/lib/stardust';

/**
 * Opening sequence — full-screen satin envelope.
 *
 *   tap brooch → brooch spins on its Y axis → bursts into gold stardust
 *   → top flap lifts toward the viewer in 3D → satin curtains swing open
 *   into the scene, revealing the invitation (already rendering behind).
 *
 * `onReveal` fires as the curtains start to part so the page and the 3D
 * camera can animate in underneath; `onDone` fires when the envelope is gone.
 */
type Phase = 'sealed' | 'spin' | 'open';

const T_SPIN = 720; // brooch spin before it bursts
const T_TOTAL = 3000; // until the envelope unmounts

export default function Envelope({
  onReveal,
  onDone,
}: {
  onReveal: () => void;
  onDone: () => void;
}) {
  const { t } = useLang();
  const [phase, setPhase] = useState<Phase>('sealed');
  const broochRef = useRef<HTMLButtonElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const timers = useRef<number[]>([]);
  const cb = useRef({ onReveal, onDone });
  cb.current = { onReveal, onDone };

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const ts = timers.current;
    return () => {
      document.body.style.overflow = prev;
      ts.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const open = () => {
    if (phase !== 'sealed') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cb.current.onReveal();
      cb.current.onDone();
      return;
    }
    setPhase('spin');
    timers.current.push(
      window.setTimeout(() => {
        const r = broochRef.current?.getBoundingClientRect();
        if (r && canvasRef.current) burst(canvasRef.current, r.left + r.width / 2, r.top + r.height / 2);
        setPhase('open');
        cb.current.onReveal();
      }, T_SPIN),
      window.setTimeout(() => cb.current.onDone(), T_TOTAL)
    );
  };

  const isOpen = phase === 'open';

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden"
      style={{ perspective: '1100px', perspectiveOrigin: '50% 40%' }}
      role="dialog"
      aria-label={t('Wedding invitation envelope', 'विवाह निमंत्रण लिफ़ाफ़ा')}
    >
      {/* ── Satin curtain panels (swing open into the scene) ── */}
      <Curtain side="left" open={isOpen} />
      <Curtain side="right" open={isOpen} />

      {/* ── Top flap: lifts toward the viewer, two-sided ── */}
      <div
        className="absolute inset-x-0 top-0 z-20"
        style={{
          height: 'min(48vh, 420px)',
          transformOrigin: '50% 0%',
          transformStyle: 'preserve-3d',
          transform: isOpen ? 'rotateX(178deg)' : 'rotateX(0deg)',
          transition: 'transform 1.05s cubic-bezier(.55,.05,.3,1)',
          filter: 'drop-shadow(0 10px 18px rgba(0,0,0,.55))',
        }}
      >
        <FlapFace />
        <FlapFace back />
      </div>

      {/* ── Brooch seal ── */}
      <div
        className="absolute left-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
        style={{ top: 'min(48vh, 420px)', perspective: '600px' }}
      >
        <button
          ref={broochRef}
          onClick={open}
          aria-label={t('Open invitation', 'निमंत्रण खोलें')}
          className={`brooch relative block h-[118px] w-[118px] outline-none ${
            phase === 'spin' ? 'brooch-spin' : ''
          } ${isOpen ? 'brooch-vanish' : ''}`}
        >
          <Brooch />
        </button>
      </div>

      {/* prompt */}
      <p
        className="pointer-events-none absolute inset-x-0 z-30 text-center text-[11px] font-semibold uppercase tracking-[0.45em] text-gold/90 transition-opacity duration-500"
        style={{
          top: 'calc(min(48vh, 420px) + 84px)',
          opacity: phase === 'sealed' ? 1 : 0,
          textShadow: '0 1px 6px rgba(0,0,0,.6)',
        }}
      >
        <span className="inline-block rounded-full border border-gold/35 bg-[#2a040e]/80 px-5 py-2 shadow-lg backdrop-blur-sm">
          <span className="tap-pulse inline-block">{t('Tap to open', 'खोलने के लिए टैप करें')}</span>
        </span>
      </p>

      {/* couple line under prompt */}
      <p
        className="pointer-events-none absolute inset-x-0 z-30 text-center text-cream/80 transition-opacity duration-500"
        style={{
          bottom: '9vh',
          opacity: phase === 'sealed' ? 1 : 0,
          fontFamily: 'var(--font-script)',
          fontSize: 30,
          textShadow: '0 2px 10px rgba(0,0,0,.6)',
        }}
      >
        <span
          className="inline-block rounded-2xl px-6 pb-1"
          style={{ background: 'radial-gradient(closest-side, rgba(42,4,14,.85), rgba(42,4,14,.55) 70%, transparent)' }}
        >
          {WEDDING.couple.groom} &amp; {WEDDING.couple.bride}
        </span>
      </p>

      {/* golden light flash at the brooch */}
      <div
        className="pointer-events-none absolute left-1/2 z-40 h-[70vmax] w-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          top: 'min(48vh, 420px)',
          background:
            'radial-gradient(circle, rgba(255,240,200,.95) 0%, rgba(255,214,130,.55) 18%, rgba(212,175,55,.18) 40%, transparent 65%)',
          opacity: isOpen ? 0 : phase === 'spin' ? 0.35 : 0,
          transform: `translate(-50%, -50%) scale(${isOpen ? 1.6 : phase === 'spin' ? 0.6 : 0.2})`,
          transition: isOpen
            ? 'opacity 1.1s ease-out .05s, transform 1.1s ease-out'
            : 'opacity .7s ease-in, transform .7s ease-in',
          animation: isOpen ? 'flashPop .9s ease-out' : undefined,
        }}
      />

      {/* stardust burst */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-40 h-full w-full" />
    </div>
  );
}

/* ── Curtain panel ─────────────────────────────────────────────────────── */

function Curtain({ side, open }: { side: 'left' | 'right'; open: boolean }) {
  const left = side === 'left';
  const style: CSSProperties = {
    width: 'calc(50% + 1px)',
    [left ? 'left' : 'right']: 0,
    transformOrigin: left ? '0% 50%' : '100% 50%',
    transform: open
      ? `rotateY(${left ? 84 : -84}deg) translateZ(0)`
      : 'rotateY(0deg)',
    opacity: open ? 0 : 1,
    transition: 'transform 1.65s cubic-bezier(.7,0,.25,1) .32s, opacity .55s ease 1.5s',
    background: [
      // pleats: alternating soft shadow / highlight folds
      'repeating-linear-gradient(90deg, rgba(0,0,0,.26) 0px, rgba(0,0,0,0) 12px, rgba(255,210,220,.07) 24px, rgba(0,0,0,0) 36px, rgba(0,0,0,.26) 48px)',
      // vertical light falloff
      'linear-gradient(180deg, rgba(255,255,255,.05), rgba(0,0,0,.35))',
      'linear-gradient(90deg, #5c0a1e, #7d1229 45%, #6a0d22)',
    ].join(','),
  };
  return (
    <div className="absolute inset-y-0 z-10 overflow-hidden" style={style}>
      {/* moving satin sheen */}
      <div className="satin-sheen absolute inset-0" />
      {/* damask embroidery */}
      <div className="damask absolute inset-0 opacity-[0.22]" />
      {/* gold embroidered vine along the inner (meeting) edge */}
      <div
        className={`absolute inset-y-0 w-10 ${left ? 'right-0' : 'left-0'}`}
        style={{ transform: left ? undefined : 'scaleX(-1)' }}
      >
        <EdgeVine />
      </div>
      {/* shading that deepens as the panel swings away */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(${left ? 90 : 270}deg, rgba(0,0,0,.1), rgba(0,0,0,.65))`,
          opacity: open ? 1 : 0,
          transition: 'opacity 1.4s ease .4s',
        }}
      />
    </div>
  );
}

function EdgeVine() {
  return (
    <svg className="h-full w-full" viewBox="0 0 40 800" preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="gEdge" x1="0" x2="1">
          <stop offset="0" stopColor="#8a6a10" />
          <stop offset=".5" stopColor="#f3d98a" />
          <stop offset="1" stopColor="#b98d1c" />
        </linearGradient>
      </defs>
      <rect x="36" y="0" width="4" height="800" fill="url(#gEdge)" />
      <rect x="31" y="0" width="1" height="800" fill="#d4af37" opacity=".7" />
      <path
        d="M24 0 C 10 40, 10 60, 24 100 S 10 160, 24 200 S 10 260, 24 300 S 10 360, 24 400 S 10 460, 24 500 S 10 560, 24 600 S 10 660, 24 700 S 10 760, 24 800"
        stroke="#d4af37"
        strokeWidth="1.2"
        fill="none"
        opacity=".75"
      />
      {Array.from({ length: 16 }, (_, i) => (
        <circle key={i} cx={i % 2 ? 13 : 22} cy={25 + i * 50} r="2.2" fill="#e9c96a" opacity=".85" />
      ))}
    </svg>
  );
}

/* ── Flap ──────────────────────────────────────────────────────────────── */

function FlapFace({ back = false }: { back?: boolean }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
        backfaceVisibility: 'hidden',
        transform: back ? 'rotateX(180deg)' : undefined,
        background: back
          ? // gold-lined underside
            'radial-gradient(120% 90% at 50% 0%, #f6e3b0 0%, #d4af37 45%, #8a6a10 100%)'
          : [
              'radial-gradient(80% 70% at 50% 10%, rgba(255,220,230,.12), transparent 70%)',
              'repeating-linear-gradient(115deg, rgba(0,0,0,.16) 0 10px, rgba(255,255,255,.035) 10px 22px)',
              'linear-gradient(180deg, #8a1530 0%, #6a0d22 60%, #4d081a 100%)',
            ].join(','),
      }}
    >
      {!back && (
        <>
          <div className="damask absolute inset-0 opacity-[0.2]" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            {/* gold trim along the two flap edges */}
            <path d="M0 0 L50 100 L100 0" fill="none" stroke="#f0d27a" strokeWidth="1.1" vectorEffect="non-scaling-stroke" />
            <path d="M3 0 L50 94 L97 0" fill="none" stroke="#d4af37" strokeWidth="0.6" strokeDasharray="2 3" vectorEffect="non-scaling-stroke" opacity=".8" />
          </svg>
          {/* ornamental crest */}
          <svg
            className="absolute left-1/2 top-[11%] w-[min(42vw,190px)] -translate-x-1/2"
            viewBox="0 0 200 70"
            aria-hidden
          >
            <g fill="none" stroke="#e7c65a" strokeWidth="1.3" strokeLinecap="round">
              <path d="M100 8 C 112 22, 130 26, 150 20 C 168 14, 182 22, 192 34" />
              <path d="M100 8 C 88 22, 70 26, 50 20 C 32 14, 18 22, 8 34" />
              <path d="M100 62 C 116 50, 140 48, 160 54 M100 62 C 84 50, 60 48, 40 54" opacity=".8" />
              <path d="M150 20 c 6 -8 14 -8 16 0 M50 20 c -6 -8 -14 -8 -16 0" />
            </g>
            <path d="M100 18 L110 35 L100 52 L90 35 Z" fill="#e7c65a" opacity=".9" />
            <circle cx="100" cy="35" r="3.2" fill="#6E0D25" />
          </svg>
        </>
      )}
    </div>
  );
}

/* ── Jewelled diamond brooch with monogram ─────────────────────────────── */

function Brooch() {
  return (
    <span className="brooch-face absolute inset-0 block" style={{ transformStyle: 'preserve-3d' }}>
      {/* glow */}
      <span className="brooch-glow absolute inset-[-14px] rounded-full" />
      {/* diamond body */}
      <span
        className="absolute left-1/2 top-1/2 block h-[82px] w-[82px] -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[10px]"
        style={{
          background: 'conic-gradient(from 45deg, #fff1b8, #b98d1c, #f3d98a, #8a6a10, #fff1b8, #b98d1c, #f3d98a, #8a6a10, #fff1b8)',
          boxShadow: '0 10px 28px rgba(0,0,0,.55), inset 0 0 0 1px rgba(255,255,255,.4)',
        }}
      >
        <span
          className="absolute inset-[7px] rounded-[6px]"
          style={{
            background: 'radial-gradient(circle at 35% 30%, #a41b38 0%, #6E0D25 55%, #3B0613 100%)',
            boxShadow: 'inset 0 0 0 1.5px #f0d27a, inset 0 0 14px rgba(0,0,0,.6)',
          }}
        />
        {/* corner pearls */}
        {[
          ['-5px', '-5px'],
          ['calc(100% - 7px)', '-5px'],
          ['-5px', 'calc(100% - 7px)'],
          ['calc(100% - 7px)', 'calc(100% - 7px)'],
        ].map(([l, tp], i) => (
          <span
            key={i}
            className="absolute h-3 w-3 rounded-full"
            style={{
              left: l,
              top: tp,
              background: 'radial-gradient(circle at 35% 30%, #ffffff, #f3e7d3 45%, #bfae94)',
              boxShadow: '0 1px 3px rgba(0,0,0,.5)',
            }}
          />
        ))}
      </span>
      {/* monogram */}
      <span
        className="absolute inset-0 flex items-center justify-center text-[25px] text-[#f6dc8c]"
        style={{ fontFamily: 'var(--font-script)', textShadow: '0 1px 2px rgba(0,0,0,.7)' }}
      >
        {LOGO.markGold ? (
          <img
            src={LOGO.markGold}
            alt={WEDDING.couple.monogram}
            className="w-[52px]"
            style={{ filter: 'drop-shadow(0 1px 2px rgba(0,0,0,.7))' }}
          />
        ) : (
          WEDDING.couple.monogram
        )}
      </span>
      {/* glint */}
      <span className="brooch-glint absolute left-1/2 top-1/2 h-[82px] w-[82px] -translate-x-1/2 -translate-y-1/2 rotate-45 overflow-hidden rounded-[10px]" />
    </span>
  );
}
