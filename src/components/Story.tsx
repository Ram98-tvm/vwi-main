import { useEffect, useRef } from 'react';
import { STORY } from '@/config/site';
import { useLang } from '@/lib/lang';
import { TiltCard, Reveal, useInView } from '@/lib/ui';
import { useTone } from './Band';
import { Mandala } from './Ornaments';

export default function Story() {
  const { t, pick } = useLang();
  const track = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);
  const marks = useRef<(HTMLDivElement | null)[]>([]);

  // The gold line draws downward as you scroll; each year medallion lights
  // up as the line reaches it.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = track.current;
      const f = fill.current;
      if (!el || !f) return;
      const r = el.getBoundingClientRect();
      const p = reduced ? 1 : Math.max(0, Math.min(1, (window.innerHeight * 0.62 - r.top) / r.height));
      f.style.height = `${(p * 100).toFixed(2)}%`;
      const tip = r.top + p * r.height;
      marks.current.forEach((m) => {
        if (!m) return;
        const mr = m.getBoundingClientRect();
        m.dataset.lit = mr.top + mr.height / 2 <= tip + 2 ? '1' : '0';
      });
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
    <div className="relative">
      <SectionHeading title={t('Our Story', 'हमारी कहानी')} kicker={t('How it all began', 'सब कहाँ से शुरू हुआ')} />

      {/* vertical golden timeline — year medallions sit on the line, cards
          zig-zag left/right of it */}
      <div ref={track} className="relative mt-8">
        {/* faint track + the gold line that draws itself */}
        <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-gold/25 to-transparent" />
        <span
          ref={fill}
          className="absolute left-1/2 top-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-gold/0 via-gold to-gold"
          style={{ height: 0 }}
        >
          <span className="absolute -bottom-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#fff1c4] shadow-[0_0_12px_4px_rgba(212,175,55,.7)]" />
        </span>

        {STORY.map((s, i) => {
          const left = i % 2 === 0;
          return (
            <div key={s.year} className="relative pb-10 last:pb-0">
              {/* rose dot marker + year on the line */}
              <div
                ref={(el) => {
                  marks.current[i] = el;
                }}
                data-lit="0"
                className="relative z-10 mx-auto mb-4 flex w-fit items-center gap-2 rounded-full border border-gold/30 bg-wine/70 py-1 pl-1 pr-3.5 opacity-70 backdrop-blur transition duration-700 data-[lit=1]:scale-105 data-[lit=1]:border-gold data-[lit=1]:bg-wine/95 data-[lit=1]:opacity-100 data-[lit=1]:shadow-[0_0_22px_rgba(212,175,55,.6)]"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-gold/70 bg-crimson">
                  <RoseDot />
                </span>
                <span className="text-[11px] font-semibold tracking-[0.3em] text-gold">
                  {s.year}
                </span>
              </div>

              <div className={`flex ${left ? 'justify-start' : 'justify-end'}`}>
                <TiltCard className="w-[88%] md:w-[calc(50%-2.5rem)]">
                  <div
                    className={`card-cream flex overflow-hidden rounded-xl ${
                      left ? 'flex-row' : 'flex-row-reverse'
                    }`}
                  >
                    <div className="w-[38%] shrink-0 overflow-hidden">
                      <img
                        src={s.photo}
                        alt={pick(s.title)}
                        className="kenburns h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className={`min-w-0 flex-1 p-4 ${left ? 'text-left' : 'text-right'}`}>
                      <Reveal>
                        <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-gold">
                          {pick(s.chapter)}
                        </p>
                        <h3
                          className="mt-1 text-2xl leading-tight text-wine"
                          style={{ fontFamily: 'var(--font-script)' }}
                        >
                          {pick(s.title)}
                        </h3>
                        <p className="mt-1.5 text-[12.5px] leading-relaxed text-charcoal">
                          {pick(s.text)}
                        </p>
                      </Reveal>
                    </div>
                  </div>
                </TiltCard>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RoseDot() {
  return (
    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" aria-hidden>
      <circle cx="10" cy="10" r="8" fill="#a41b38" />
      <path
        d="M10 4.5c2.6 0 4.2 2 4.2 4.1 0 2.6-2.2 4.4-4.4 4.4-2 0-3.6-1.4-3.6-3.3 0-1.7 1.3-2.9 2.9-2.9 1.3 0 2.3 1 2.3 2.2"
        fill="none"
        stroke="#f3c6cf"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SectionHeading({
  title,
  kicker,
}: {
  title: string;
  kicker?: string;
}) {
  const cream = useTone() === 'cream';
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  return (
    <Reveal className="relative text-center">
      {/* slowly turning gold mandala behind the title */}
      <div ref={ref} className="pointer-events-none absolute left-1/2 top-1/2 -z-0 -translate-x-1/2 -translate-y-1/2">
        <Mandala className={`h-[220px] w-[220px] md:h-[260px] md:w-[260px] ${cream ? 'text-[#b98d1c]/20' : 'text-gold/15'}`} />
      </div>
      {kicker && (
        <p
          className={`relative text-[10px] font-semibold uppercase tracking-[0.45em] ${
            cream ? 'text-[#9a7514]' : 'text-gold'
          }`}
        >
          {kicker}
        </p>
      )}
      {/* gold-foil title, written on left → right like a pen stroke */}
      <h2
        className={`write-on relative mt-2 text-[42px] leading-tight md:text-[52px] ${inView ? 'written' : ''}`}
        style={{ fontFamily: 'var(--font-script)' }}
      >
        <span className={`inline-block ${cream ? 'gold-foil-deep' : 'gold-foil'}`}>{title}</span>
      </h2>
      <div className="relative mx-auto mt-3 flex items-center justify-center gap-2">
        <span className="h-px w-10 bg-gold/60" />
        <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
        <span className="h-px w-10 bg-gold/60" />
      </div>
    </Reveal>
  );
}
