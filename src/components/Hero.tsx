import { useEffect, useRef } from 'react';
import { WEDDING, LOGO } from '@/config/site';
import { useLang } from '@/lib/lang';
import { TiltCard } from '@/lib/ui';
import { Filigree } from './Ornaments';

/** Hero with scroll-linked depth separation between crest and names. */
export default function Hero() {
  const { t, pick } = useLang();
  const crest = useRef<HTMLDivElement>(null);
  const names = useRef<HTMLDivElement>(null);
  const garlandL = useRef<HTMLDivElement>(null);
  const garlandR = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      // Only animate while the hero is on screen
      const y = Math.min(window.scrollY, window.innerHeight * 1.2);
      // Foreground names rise slightly faster; crest lags behind (background
      // depth) — subtle so the layers never collide inside the card.
      if (names.current)
        names.current.style.transform = `translate3d(0, ${-y * 0.07}px, 0)`;
      if (crest.current)
        crest.current.style.transform = `translate3d(0, ${y * 0.06}px, 0) scale(${1 - y * 0.00015})`;
      if (garlandL.current)
        garlandL.current.style.transform = `translateY(${-y * 0.05}px) translateX(${-y * 0.04}px)`;
      if (garlandR.current)
        garlandR.current.style.transform = `translateY(${-y * 0.05}px) translateX(${y * 0.04}px)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-x-clip pb-28 pt-20 text-center">
      {/* Rose garlands (background layer — slower parallax) */}
      <div
        ref={garlandL}
        className="pointer-events-none absolute -left-6 top-0 z-0 opacity-90"
      >
        <div className="fade-in-late">
          <Garland />
        </div>
      </div>
      <div
        ref={garlandR}
        className="pointer-events-none absolute -right-6 top-0 z-0 -scale-x-100 opacity-90"
      >
        <div className="fade-in-late">
          <Garland />
        </div>
      </div>

      <TiltCard className="relative z-10 mx-auto w-full max-w-[480px] md:max-w-[620px]">
        <div className="hero-intro card-cream relative overflow-hidden rounded-2xl px-6 py-12 md:px-12 md:py-16">
          <Filigree />
          {/* Monogram crest badge */}
          <div ref={crest} className="mx-auto w-fit">
            <div className="relative flex h-24 w-24 items-center justify-center">
              <svg viewBox="0 0 100 100" className="absolute inset-0 text-gold">
                <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 3" />
                <path d="M50 6 C 58 16, 66 18, 74 14 M50 6 C 42 16, 34 18, 26 14" fill="none" stroke="currentColor" strokeWidth="1" />
                <path d="M50 94 C 58 84, 66 82, 74 86 M50 94 C 42 84, 34 82, 26 86" fill="none" stroke="currentColor" strokeWidth="1" />
              </svg>
              {LOGO.markInk ? (
                <img src={LOGO.markInk} alt={WEDDING.couple.monogram} className="relative w-[60px]" />
              ) : (
                <span
                  className="gold-foil-deep text-2xl"
                  style={{ fontFamily: 'var(--font-script)' }}
                >
                  {WEDDING.couple.monogram}
                </span>
              )}
            </div>
          </div>

          <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.5em] text-crimson">
            {t('Save the Date', 'तारीख़ याद रखें')}
          </p>

          <div ref={names} className="will-change-transform">
            <h1
              className="gold-foil-deep mt-4 text-[44px] leading-[1.15] md:text-[68px]"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              {WEDDING.couple.groom}
              <span className="mx-2 align-middle text-3xl text-crimson/80 md:text-4xl">&</span>
              <br />
              {WEDDING.couple.bride}
            </h1>
          </div>

          <div className="mx-auto mt-5 flex max-w-[240px] items-center gap-3">
            <span className="h-px flex-1 bg-gold/50" />
            <Sparkle />
            <span className="h-px flex-1 bg-gold/50" />
          </div>

          <p className="mt-5 text-balance text-[13px] font-medium tracking-[0.16em] text-charcoal min-[380px]:text-sm min-[380px]:tracking-[0.2em]">
            {pick(WEDDING.dateDisplay).toUpperCase()}
          </p>
          <p className="mt-1.5 text-[11px] tracking-[0.16em] text-charcoal/70">
            <span className="whitespace-nowrap">{WEDDING.venue.name.toUpperCase()}</span>{' '}
            <span className="whitespace-nowrap">· {WEDDING.venue.city.toUpperCase()}</span>
          </p>
        </div>
      </TiltCard>

      {/* Scroll cue */}
      <div className="absolute bottom-20 left-1/2 z-10 -translate-x-1/2 text-center">
       <div className="fade-in-late">
        <div className="mx-auto h-9 w-5 rounded-full border border-gold/50 p-1">
          <div className="dot-scroll mx-auto h-1.5 w-1.5 rounded-full bg-gold" />
        </div>
        <p className="mt-2 text-[9px] uppercase tracking-[0.35em] text-gold/70">
          {t('Scroll', 'स्क्रॉल')}
        </p>
       </div>
      </div>
    </section>
  );
}

function Sparkle() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" className="text-gold">
      <path
        d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z"
        fill="currentColor"
        opacity="0.9"
      />
    </svg>
  );
}

/** Draped swag: twin gold threads with spiral roses, leaves and pearl drops. */
function Garland() {
  const pts = [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const x = 10 + i * 28;
    const y = 14 + Math.sin((i / 6) * Math.PI) * 26;
    return { x, y, i };
  });
  const palette = [
    ['#7d1229', '#3B0613'],
    ['#e9b7bf', '#b86a7a'],
    ['#a41b38', '#5c0a1e'],
    ['#fbf1e2', '#d9c1a3'],
  ];
  return (
    <svg viewBox="-6 0 202 96" fill="none" className="h-auto w-[200px] md:w-[340px]" aria-hidden>
      <defs>
        <linearGradient id="gThread" x1="0" x2="1">
          <stop offset="0" stopColor="#8a6a10" />
          <stop offset=".5" stopColor="#f3d98a" />
          <stop offset="1" stopColor="#8a6a10" />
        </linearGradient>
      </defs>
      {/* gold threads */}
      <path d="M-6 6 C 50 52, 140 52, 196 6" stroke="url(#gThread)" strokeWidth="1.4" />
      <path d="M-6 10 C 50 58, 140 58, 196 10" stroke="#d4af37" strokeWidth=".6" strokeDasharray="1 2.5" opacity=".8" />
      {/* pearl drops */}
      {pts.slice(0, -1).map(({ x, y }, k) => (
        <g key={`d${k}`}>
          <line x1={x + 14} y1={y + 6} x2={x + 14} y2={y + 20} stroke="#d4af37" strokeWidth=".5" />
          <circle cx={x + 14} cy={y + 22} r="2.2" fill="#fffaf2" stroke="#d9c7ab" strokeWidth=".4" />
        </g>
      ))}
      {pts.map(({ x, y, i }) => {
        const big = i % 2 === 0;
        const r = big ? 8.5 : 6;
        const [petal, core] = palette[i % palette.length];
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            {/* leaves */}
            <path d={`M${-r - 6} 3 C ${-r - 2} -4, ${-r + 2} -3, ${-r + 1} 2 C ${-r - 1} 5, ${-r - 4} 5, ${-r - 6} 3 Z`} fill="#3f6b35" />
            <path d={`M${r + 6} 4 C ${r + 2} -3, ${r - 2} -2, ${r - 1} 3 C ${r + 1} 6, ${r + 4} 6, ${r + 6} 4 Z`} fill="#2f5a2a" />
            <circle r={r} fill={petal} />
            <circle r={r * 0.78} cx={r * 0.06} cy={-r * 0.05} fill={core} opacity=".5" />
            <path
              d={`M${-r * 0.55} ${r * 0.1} C ${-r * 0.5} ${-r * 0.7}, ${r * 0.6} ${-r * 0.7}, ${r * 0.55} ${r * 0.05} C ${r * 0.5} ${r * 0.55}, ${-r * 0.3} ${r * 0.6}, ${-r * 0.25} 0 C ${-r * 0.2} ${-r * 0.35}, ${r * 0.28} ${-r * 0.3}, ${r * 0.2} ${r * 0.05}`}
              stroke="rgba(0,0,0,.3)"
              strokeWidth={r * 0.1}
              strokeLinecap="round"
            />
            <circle r={r} stroke="rgba(255,255,255,.22)" strokeWidth={r * 0.07} />
          </g>
        );
      })}
    </svg>
  );
}
