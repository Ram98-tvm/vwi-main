import { useEffect, useRef, useState } from 'react';
import { WEDDING } from '@/config/site';
import { useLang } from '@/lib/lang';

function diff(target: number) {
  let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
  const d = Math.floor(s / 86400);
  s -= d * 86400;
  const h = Math.floor(s / 3600);
  s -= h * 3600;
  const m = Math.floor(s / 60);
  const sec = s - m * 60;
  return { d, h, m, s: sec };
}

/**
 * Crimson damask countdown with 3D flip on digit change.
 * Counts to COUNTDOWN_TO in weddingConfig.ts (that event's date + start, in
 * the wedding's time zone).
 */
export default function Countdown() {
  const { t } = useLang();
  const target = new Date(WEDDING.countdownTarget).getTime();
  const [time, setTime] = useState(() => diff(target));
  const [done, setDone] = useState(() => Date.now() >= target);

  useEffect(() => {
    let id = 0;
    // Re-render just after each real second boundary (relative to the
    // target), so the seconds are never stale and never drift or skip.
    const tick = () => {
      const rem = target - Date.now();
      setTime(diff(target));
      setDone(rem <= 0);
      if (rem <= 0) return;
      id = window.setTimeout(tick, (rem % 1000) + 15);
    };
    tick();
    // Background tabs throttle timers — catch up immediately on return.
    const onVis = () => {
      if (document.visibilityState === 'visible') {
        window.clearTimeout(id);
        tick();
      }
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      window.clearTimeout(id);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [target]);

  const cells = [
    { v: time.d, l: t('Days', 'दिन') },
    { v: time.h, l: t('Hours', 'घंटे') },
    { v: time.m, l: t('Minutes', 'मिनट') },
    { v: time.s, l: t('Seconds', 'सेकंड') },
  ];

  return (
    <div className="damask relative overflow-hidden rounded-2xl border border-gold/40 bg-crimson p-5 shadow-xl">
      <p className="text-center text-[10px] font-semibold uppercase tracking-[0.4em] text-gold">
        {t('Counting Down to Forever', 'हमेशा के लिए उल्टी गिनती')}
      </p>
      {done ? (
        <p
          className="mt-3 text-center text-3xl text-cream"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          {t('The celebration has begun', 'उत्सव आरंभ हो गया')}
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-4 gap-2.5">
          {cells.map((c) => (
            <FlipCell key={c.l} value={c.v} label={c.l} />
          ))}
        </div>
      )}
    </div>
  );
}

function FlipCell({ value, label }: { value: number; label: string }) {
  const prev = useRef(value);
  const [old, setOld] = useState(value);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (value !== prev.current) {
      setOld(prev.current);
      prev.current = value;
      setTick((n) => n + 1);
    }
  }, [value]);

  const cur = String(value).padStart(2, '0');
  const was = String(old).padStart(2, '0');
  const flipping = tick > 0 && old !== value;

  return (
    <div className="text-center">
      <div
        className="flip-cell relative h-14 rounded-lg border border-gold/60 bg-wine shadow-inner"
        style={{ perspective: '260px' }}
      >
        {/* static halves: new value on top, old value on bottom until flap lands */}
        <Half pos="top" text={cur} />
        <Half pos="bottom" text={flipping ? was : cur} />
        {flipping && (
          <>
            <Half key={`a${tick}`} pos="top" text={was} className="flip-down" />
            <Half key={`b${tick}`} pos="bottom" text={cur} className="flip-up" />
          </>
        )}
        {/* horizontal split-line */}
        <span className="pointer-events-none absolute left-0 top-1/2 z-20 h-px w-full -translate-y-1/2 bg-black/50" />
      </div>
      <p className="mt-1.5 text-[9px] uppercase tracking-[0.2em] text-cream/85">
        {label}
      </p>
    </div>
  );
}

function Half({
  pos,
  text,
  className = '',
}: {
  pos: 'top' | 'bottom';
  text: string;
  className?: string;
}) {
  const top = pos === 'top';
  return (
    <div
      className={`absolute inset-x-0 overflow-hidden ${top ? 'top-0 rounded-t-lg' : 'bottom-0 rounded-b-lg'} ${className}`}
      style={{
        height: '50%',
        transformOrigin: top ? 'bottom' : 'top',
        backfaceVisibility: 'hidden',
        background: top
          ? 'linear-gradient(180deg, #4d0a1c, #3B0613)'
          : 'linear-gradient(180deg, #33050f, #3B0613)',
      }}
    >
      <span
        className="absolute inset-x-0 flex h-14 items-center justify-center text-2xl font-semibold tabular-nums text-gold"
        style={{ top: top ? 0 : '-100%' }}
      >
        {text}
      </span>
    </div>
  );
}
