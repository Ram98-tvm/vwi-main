import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { MOMENTS } from '@/config/site';
import { useLang } from '@/lib/lang';
import { SectionHeading } from './Story';
import { useTone } from './Band';

/** 3D coverflow carousel: center photo straight, side photos angled inward. */
export default function Moments() {
  const { t } = useLang();
  const cream = useTone() === 'cream';
  const [idx, setIdx] = useState(0);
  const [viewing, setViewing] = useState<number | null>(null);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  const n = MOMENTS.length;

  const go = (d: number) => setIdx((i) => (i + d + n) % n);

  return (
    <div>
      <SectionHeading title={t('Moments', 'पल')} kicker={t('Our favourite frames', 'हमारे प्रिय क्षण')} />

      <div
        className="relative mt-8 h-[300px] w-full md:h-[440px] cursor-grab select-none overflow-hidden outline-none active:cursor-grabbing"
        style={{
          perspective: '1000px',
          touchAction: 'pan-y',
          // soft fade where the side photos meet the container edge
          maskImage: 'linear-gradient(90deg, transparent 0, #000 9%, #000 91%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(90deg, transparent 0, #000 9%, #000 91%, transparent 100%)',
        }}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label={t('Moments', 'पल')}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') go(-1);
          if (e.key === 'ArrowRight') go(1);
        }}
        onPointerDown={(e) => {
          startX.current = e.clientX;
          swiped.current = false;
        }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          if (Math.abs(dx) > 40) {
            swiped.current = true;
            go(dx < 0 ? 1 : -1);
          }
          startX.current = null;
        }}
        onPointerCancel={() => {
          startX.current = null;
        }}
      >
        {MOMENTS.map((src, i) => {
          let off = i - idx;
          // wrap for continuous loop feel
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const abs = Math.abs(off);
          const hidden = abs > 2;
          return (
            <div
              key={src}
              className="absolute left-1/2 top-1/2 h-[280px] w-[220px] md:h-[400px] md:w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-2xl transition-all duration-500"
              style={{
                transform: `translate(-50%, -50%) translateX(${
                  off * 46
                }%) rotateY(${-off * 22}deg) scale(${abs === 0 ? 1 : 0.86})`,
                opacity: hidden ? 0 : abs === 0 ? 1 : 0.75,
                zIndex: 10 - abs,
                pointerEvents: hidden ? 'none' : 'auto',
                filter: abs === 0 ? 'none' : 'brightness(0.8)',
                boxShadow: '0 18px 40px rgba(0,0,0,.45)',
              }}
              onClick={() => {
                if (swiped.current) return;
                if (off !== 0) setIdx(i);
                else setViewing(i); // centre photo → full-screen gallery
              }}
            >
              <img
                src={src}
                alt={`Moment ${i + 1}`}
                className="h-full w-full rounded-2xl object-cover"
                draggable={false}
                loading="lazy"
              />
              <span className="pointer-events-none absolute inset-0 rounded-2xl border border-gold/40" />
              {off === 0 && (
                <span className="pointer-events-none absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-gold/50 bg-wine/60 text-gold backdrop-blur">
                  <Expand size={14} />
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          onClick={() => go(-1)}
          aria-label="Previous photo"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 text-gold transition hover:bg-gold/15"
        >
          <ChevronLeft size={17} />
        </button>
        <div className="flex gap-1.5">
          {MOMENTS.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              aria-label={`Go to photo ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === idx ? 'w-5 bg-gold' : `w-1.5 ${cream ? 'bg-wine/25' : 'bg-cream/40'}`
              }`}
            />
          ))}
        </div>
        <button
          onClick={() => go(1)}
          aria-label="Next photo"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 text-gold transition hover:bg-gold/15"
        >
          <ChevronRight size={17} />
        </button>
      </div>
      {viewing !== null && (
        <Lightbox
          index={viewing}
          onIndex={(k) => {
            setViewing(k);
            setIdx(k);
          }}
          onClose={() => setViewing(null)}
        />
      )}
    </div>
  );
}

/** Full-screen photo viewer: swipe / arrows / ← → keys, Esc or ✕ to close. */
function Lightbox({
  index,
  onIndex,
  onClose,
}: {
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const { t } = useLang();
  const n = MOMENTS.length;
  const startX = useRef<number | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const go = (d: number) => onIndex((index + d + n) % n);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onIndex((index - 1 + n) % n);
      if (e.key === 'ArrowRight') onIndex((index + 1) % n);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, n, onClose, onIndex]);

  return createPortal(
    <div
      className="fade-in fixed inset-0 z-[75] flex flex-col bg-[#0b0104]/95 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={t('Photo gallery', 'फ़ोटो गैलरी')}
      style={{ touchAction: 'pan-y' }}
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => {
        if (startX.current === null) return;
        const dx = e.clientX - startX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        startX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-4 pt-4 text-gold">
        <span className="text-[11px] font-semibold tracking-[0.35em]">
          {index + 1} / {n}
        </span>
        <button
          ref={closeBtn}
          onClick={onClose}
          aria-label={t('Close', 'बंद करें')}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 transition hover:bg-gold/15"
        >
          <X size={18} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-4 md:px-20">
        <img
          key={index}
          src={MOMENTS[index]}
          alt={`Moment ${index + 1}`}
          className="lb-in max-h-full max-w-full select-none rounded-xl object-contain shadow-[0_20px_60px_rgba(0,0,0,.6)] ring-1 ring-gold/30"
          draggable={false}
        />
        {n > 1 && (
          <>
            <button
              onClick={() => go(-1)}
              aria-label={t('Previous photo', 'पिछली फ़ोटो')}
              className="absolute left-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-wine/60 text-gold transition hover:bg-wine/90 md:flex"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label={t('Next photo', 'अगली फ़ोटो')}
              className="absolute right-2 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-wine/60 text-gold transition hover:bg-wine/90 md:flex"
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}
      </div>

      {/* thumbnails */}
      <div className="flex justify-center gap-2 overflow-x-auto px-4 pb-6">
        {MOMENTS.map((src, i) => (
          <button
            key={src}
            onClick={() => onIndex(i)}
            aria-label={`${t('Photo', 'फ़ोटो')} ${i + 1}`}
            className={`h-12 w-12 shrink-0 overflow-hidden rounded-md ring-2 transition ${
              i === index ? 'opacity-100 ring-gold' : 'opacity-50 ring-transparent hover:opacity-80'
            }`}
          >
            <img src={src} alt="" className="h-full w-full object-cover" draggable={false} />
          </button>
        ))}
      </div>
    </div>,
    document.body
  );
}
