import { createContext, useContext, type ReactNode } from 'react';

export type Tone = 'wine' | 'cream';
const ToneCtx = createContext<Tone>('wine');
// eslint-disable-next-line react-refresh/only-export-components
export const useTone = () => useContext(ToneCtx);

/**
 * Full-bleed section band. The page alternates translucent wine satin (the
 * 3D candlelit scene glows through) with opaque ivory silk. Cream bands
 * carry the satin-wave dividers on both edges, so the whole page reads as
 * one continuous draped tapestry rather than stacked boxes.
 */
export default function Band({
  id,
  tone,
  roses = 'left',
  width = '',
  children,
  className = '',
}: {
  id?: string;
  tone: Tone;
  roses?: 'left' | 'right';
  /** extra max-width classes for the content on wider screens */
  width?: string;
  children: ReactNode;
  className?: string;
}) {
  const cream = tone === 'cream';
  return (
    <ToneCtx.Provider value={tone}>
      <section
        id={id}
        className={`relative px-4 md:px-8 ${
          cream ? 'band-cream z-[2] py-14 md:py-24' : 'band-wine z-[1] py-24 md:py-32'
        } ${className}`}
      >
        {cream && (
          <>
            <SatinEdge position="top" roses={roses} />
            <SatinEdge position="bottom" roses={roses === 'left' ? 'right' : 'left'} />
          </>
        )}
        <div className={`relative mx-auto w-full max-w-[480px] ${width}`}>{children}</div>
      </section>
    </ToneCtx.Provider>
  );
}

/* ── Satin wave edge with gold ribbon + rose cluster ───────────────────── */

const WAVE = 'C 70 6, 130 52, 210 30 C 290 8, 350 46, 420 22';

function SatinEdge({ position, roses }: { position: 'top' | 'bottom'; roses: 'left' | 'right' }) {
  const top = position === 'top';
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 h-[64px] md:h-[96px]"
      style={{
        [top ? 'bottom' : 'top']: 'calc(100% - 1px)',
        transform: top ? undefined : 'scaleY(-1)',
      }}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 420 64" preserveAspectRatio="none">
        <defs>
          <linearGradient id={`silk-${position}`} x1="0" x2="1">
            <stop offset="0" stopColor="#f7ecdc" />
            <stop offset=".3" stopColor="#fffaf2" />
            <stop offset=".55" stopColor="#f2e2cc" />
            <stop offset=".8" stopColor="#fdf6ee" />
            <stop offset="1" stopColor="#efdcc3" />
          </linearGradient>
          <linearGradient id={`ribbon-${position}`} x1="0" x2="1">
            <stop offset="0" stopColor="#8a6a10" />
            <stop offset=".25" stopColor="#f3d98a" />
            <stop offset=".5" stopColor="#b98d1c" />
            <stop offset=".75" stopColor="#f6e3a8" />
            <stop offset="1" stopColor="#8a6a10" />
          </linearGradient>
          <linearGradient id={`fold-${position}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6E0D25" stopOpacity=".0" />
            <stop offset="1" stopColor="#6E0D25" stopOpacity=".35" />
          </linearGradient>
        </defs>
        {/* soft burgundy under-fold peeking out */}
        <path d={`M0 64 L0 18 ${WAVE.replace(/(\d+) (\d+)/g, (_, x, y) => `${x} ${+y - 8}`)} L420 64 Z`} fill={`url(#fold-${position})`} />
        {/* silk body */}
        <path d={`M0 64 L0 26 ${WAVE} L420 64 Z`} fill={`url(#silk-${position})`} />
        {/* highlight crease */}
        <path d={`M0 33 ${WAVE.replace(/(\d+) (\d+)/g, (_, x, y) => `${x} ${+y + 9}`)}`} fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.2" />
        {/* gold ribbon */}
        <path d={`M0 26 ${WAVE}`} fill="none" stroke={`url(#ribbon-${position})`} strokeWidth="2.4" />
        <path d={`M0 22 ${WAVE.replace(/(\d+) (\d+)/g, (_, x, y) => `${x} ${+y - 4}`)}`} fill="none" stroke="#f6c6cf" strokeOpacity=".55" strokeWidth=".9" />
      </svg>
      <div
        className="absolute bottom-[6px] w-[92px] md:w-[160px]"
        style={{
          [roses]: '-6px',
          transform: `${roses === 'right' ? 'scaleX(-1)' : ''} ${top ? '' : 'scaleY(-1)'}`,
        }}
      >
        <RoseCluster />
      </div>
    </div>
  );
}

function Rose({ x, y, r, petal, core }: { x: number; y: number; r: number; petal: string; core: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={petal} />
      <circle r={r * 0.78} cx={r * 0.06} cy={-r * 0.05} fill={core} opacity=".55" />
      <path
        d={`M${-r * 0.55} ${r * 0.1} C ${-r * 0.5} ${-r * 0.7}, ${r * 0.6} ${-r * 0.7}, ${r * 0.55} ${r * 0.05} C ${r * 0.5} ${r * 0.55}, ${-r * 0.3} ${r * 0.6}, ${-r * 0.25} ${0} C ${-r * 0.2} ${-r * 0.35}, ${r * 0.28} ${-r * 0.3}, ${r * 0.2} ${r * 0.05}`}
        fill="none"
        stroke="rgba(0,0,0,.28)"
        strokeWidth={r * 0.09}
        strokeLinecap="round"
      />
      <circle r={r} fill="none" stroke="rgba(255,255,255,.25)" strokeWidth={r * 0.06} />
    </g>
  );
}

function RoseCluster() {
  return (
    <svg viewBox="0 0 92 60" className="w-full drop-shadow-[0_4px_6px_rgba(59,6,19,.35)]">
      {/* leaves */}
      <g fill="#3f6b35">
        <path d="M18 44 C 4 40, 2 30, 8 26 C 16 30, 20 36, 18 44 Z" />
        <path d="M58 48 C 72 50, 82 44, 84 36 C 74 34, 64 40, 58 48 Z" />
        <path d="M40 22 C 36 10, 42 2, 48 2 C 50 12, 46 18, 40 22 Z" opacity=".9" />
      </g>
      <g fill="none" stroke="#2f5a2a" strokeWidth=".6" opacity=".6">
        <path d="M8 26 C 12 34, 16 40, 18 44 M84 36 C 74 42, 64 46, 58 48" />
      </g>
      {/* buds / baby's breath */}
      {[
        [10, 18],
        [70, 20],
        [80, 28],
        [30, 12],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.2" fill="#fffaf2" stroke="#e9d6bf" strokeWidth=".5" />
      ))}
      <Rose x={30} y={38} r={14} petal="#7d1229" core="#3B0613" />
      <Rose x={54} y={32} r={11} petal="#e9b7bf" core="#c98591" />
      <Rose x={70} y={44} r={8.5} petal="#fbf1e2" core="#e6cfb4" />
      <Rose x={14} y={50} r={7} petal="#a41b38" core="#5c0a1e" />
    </svg>
  );
}
