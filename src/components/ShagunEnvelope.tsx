import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, X } from 'lucide-react';
import { WEDDING } from '@/config/site';
import { useLang } from '@/lib/lang';
import { ShagunContent } from './TravelStay';
import { Filigree } from './Ornaments';

/**
 * Open crimson envelope with a scalloped card that rises out of the pocket
 * as you scroll to it. Tapping it opens a slide-up sheet with Shagun details.
 */
export default function ShagunEnvelope() {
  const { t } = useLang();
  const wrap = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  // Scroll-linked rise: card peeks out at first, slides up as the envelope
  // travels from the bottom of the screen towards the middle.
  useEffect(() => {
    const el = wrap.current;
    const c = card.current;
    if (!el || !c) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight || 1;
      const r = el.getBoundingClientRect();
      let p = reduced ? 1 : (vh * 0.95 - r.top) / (vh * 0.55);
      p = Math.max(0, Math.min(1, p));
      const e = 1 - Math.pow(1 - p, 3);
      c.style.transform = `translateY(${(-46 * e).toFixed(2)}%) rotate(${((1 - e) * -1.5).toFixed(2)}deg)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={wrap} className="relative mx-auto mt-10 w-full max-w-[340px] pt-[130px]">
        <button
          onClick={() => setOpen(true)}
          className="group relative block h-[230px] w-full text-left outline-none"
          aria-haspopup="dialog"
          aria-label={t('Open the Shagun card', 'शगुन कार्ड खोलें')}
        >
          {/* open flap, standing up behind the card */}
          <span
            className="absolute bottom-[calc(100%-2px)] left-0 h-[118px] w-full"
            style={{
              clipPath: 'polygon(0 100%, 50% 0, 100% 100%)',
              background: 'linear-gradient(0deg, #4d081a, #6E0D25 70%, #7d1229)',
            }}
          >
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
              <path d="M0 100 L50 0 L100 100" fill="none" stroke="#e7c65a" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
            </svg>
          </span>

          {/* envelope back */}
          <span
            className="absolute inset-0 rounded-b-xl"
            style={{ background: 'linear-gradient(180deg, #3B0613, #4d081a)' }}
          />

          {/* rising scalloped card */}
          <div
            ref={card}
            className="absolute inset-x-[7%] bottom-3 h-[250px] will-change-transform"
            style={{ transition: 'filter .3s' }}
          >
            <div
              className="scallop-top absolute inset-0 rounded-b-md"
              style={{
                background: 'linear-gradient(180deg, #fffdf9, #fbf1e2)',
                boxShadow: '0 -6px 20px rgba(0,0,0,.25)',
              }}
            >
              <div className="absolute inset-x-3 bottom-3 top-6 rounded border border-gold/45" />
              <div className="relative flex h-full flex-col items-center pt-9 text-center">
                <p className="font-serif text-[13px] font-semibold uppercase tracking-[0.32em] text-wine">
                  {t('A Little Something', 'एक छोटा सा')}
                </p>
                <p className="mt-2 text-[38px] leading-none text-crimson" style={{ fontFamily: 'var(--font-script)' }}>
                  {t('Extra', 'उपहार')}
                </p>
                <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9a7514]">
                  {t('Tap to open', 'खोलने के लिए टैप करें')}
                </p>
                <ChevronDown size={16} className="bob mt-1 text-[#9a7514]" />
              </div>
            </div>
          </div>

          {/* front pocket */}
          <span
            className="absolute inset-0 rounded-b-xl"
            style={{
              clipPath: 'polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%)',
              background: [
                'repeating-linear-gradient(115deg, rgba(0,0,0,.12) 0 9px, rgba(255,255,255,.03) 9px 20px)',
                'radial-gradient(90% 70% at 50% 100%, #8a1530 0%, #6E0D25 55%, #4d081a 100%)',
              ].join(','),
              filter: 'drop-shadow(0 -3px 6px rgba(0,0,0,.35))',
            }}
          >
            <span className="damask absolute inset-0 opacity-20" />
          </span>
          {/* gold scalloped trim along the pocket's V */}
          <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <path d="M0 0 L50 54 L100 0" fill="none" stroke="#f0d27a" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
            <path d="M2 4 L50 58 L98 4" fill="none" stroke="#d4af37" strokeWidth="3" strokeDasharray="0.1 7" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>

          {/* gold filigree seal */}
          <span
            className="absolute left-1/2 top-[54%] flex h-[66px] w-[66px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition group-hover:scale-105"
            style={{
              background: 'radial-gradient(circle at 35% 30%, #f6e3a8 0%, #D4AF37 45%, #8a6a10 100%)',
              boxShadow: '0 0 0 3px rgba(212,175,55,.3), 0 6px 16px rgba(0,0,0,.5), 0 0 22px rgba(255,205,100,.35)',
            }}
          >
            <span className="absolute inset-[5px] rounded-full border border-dashed border-[#6b4f0b]/60" />
            <span className="text-[17px] text-[#4a3606]" style={{ fontFamily: 'var(--font-script)' }}>
              {WEDDING.couple.monogram}
            </span>
          </span>
        </button>
      </div>

      {open && <Sheet onClose={() => setOpen(false)} />}
    </>
  );
}

function Sheet({ onClose }: { onClose: () => void }) {
  const { t } = useLang();
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-end justify-center" role="dialog" aria-modal="true" aria-label={t('Shagun', 'शगुन')}>
      <div className="fade-in absolute inset-0 bg-[#16020a]/75 backdrop-blur-sm" onClick={onClose} />
      <div className="sheet-up card-cream relative max-h-[88vh] w-full max-w-[480px] overflow-y-auto rounded-t-3xl px-6 pb-10 pt-8">
        <Filigree inset="0.75rem" />
        <span className="absolute left-1/2 top-2.5 h-1 w-10 -translate-x-1/2 rounded-full bg-gold/40" />
        <button
          ref={closeBtn}
          onClick={onClose}
          aria-label={t('Close', 'बंद करें')}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 text-wine transition hover:bg-gold/15"
        >
          <X size={16} />
        </button>
        <ShagunContent />
      </div>
    </div>,
    document.body
  );
}
