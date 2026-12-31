import { useEffect, useRef, useState } from 'react';
import {
  Flower2,
  Hand,
  Music,
  Drum,
  Flame,
  Wine,
  MapPin,
  CalendarPlus,
  Car,
  Clock3,
  Heart,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import { EVENTS, EVENT_DAYS, WEDDING, longDate, type WeddingEvent, type Bi } from '@/config/site';
import { useLang } from '@/lib/lang';
import { downloadIcs } from '@/lib/ics';
import { TiltCard, useInView } from '@/lib/ui';
import { SectionHeading } from './Story';

const ICONS = {
  flower: Flower2,
  hand: Hand,
  music: Music,
  drum: Drum,
  flame: Flame,
  wine: Wine,
  heart: Heart,
  sparkles: Sparkles,
} as const;

export default function Celebrations() {
  const { t, pick } = useLang();
  const [activeDay, setActiveDay] = useState(0);
  const dayRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = window.innerHeight * 0.45;
      let cur = 0;
      dayRefs.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= mid) cur = i;
      });
      setActiveDay(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const scrollToDay = (i: number) => {
    dayRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative">
      <SectionHeading
        title={t('The Celebrations', 'उत्सव')}
        kicker={t(
          `${EVENTS.length} ${EVENTS.length === 1 ? 'event' : 'events'} · ${EVENT_DAYS.length} ${EVENT_DAYS.length === 1 ? 'day' : 'days'}`,
          `${EVENTS.length} कार्यक्रम · ${EVENT_DAYS.length} दिन`
        )}
      />

      {/* Sticky date rail */}
      <div className="sticky top-16 z-30 mx-auto mt-6 w-fit">
        <div className="flex gap-1.5 rounded-full border border-gold/40 bg-wine/90 p-1.5 shadow-lg backdrop-blur-md">
          {EVENT_DAYS.map((d, i) => (
            <button
              key={d.iso}
              onClick={() => scrollToDay(i)}
              className={`rounded-full px-3.5 py-1.5 text-[10px] font-semibold tracking-widest transition ${
                activeDay === i
                  ? 'bg-gold text-wine shadow'
                  : 'text-cream/85 hover:text-gold'
              }`}
            >
              {pick(d.label)}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 space-y-14">
        {EVENT_DAYS.map((d, i) => {
          const dayEvents = EVENTS.filter((e) => e.dayISO === d.iso);
          const date = longDate(d.iso);
          return (
            <section
              key={d.iso}
              ref={(el) => {
                dayRefs.current[i] = el;
              }}
              className="scroll-mt-32"
            >
              <div className="mb-6 flex items-center justify-center gap-4">
                <span className="h-px w-10 bg-gold/50 md:w-16" />
                <p className="text-center text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
                  {t(`Day ${i + 1}`, `दिन ${i + 1}`)} · {pick(date)}
                </p>
                <span className="h-px w-10 bg-gold/50 md:w-16" />
              </div>
              <div className="mx-auto max-w-4xl space-y-10 md:grid md:grid-cols-2 md:gap-8 md:space-y-0">
                {dayEvents.map((ev) => (
                  <EventCard key={ev.id} ev={ev} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function EventCard({ ev }: { ev: WeddingEvent }) {
  const { t, pick } = useLang();
  const Icon = ICONS[ev.icon];
  const ride = ev.place;

  const addCal = () =>
    downloadIcs({
      uid: `wedding-${ev.id}`,
      title: `${pick(ev.title)} — ${WEDDING.couple.names}`,
      description: pick(ev.description),
      location: `${ev.place.name}, ${ev.place.address}`,
      start: ev.start,
      end: ev.end,
    });

  return (
    <TiltCard className="mx-auto h-full w-full">
      <article className="card-cream h-full overflow-hidden rounded-2xl"
      >
        <div className="relative h-40 overflow-hidden">
          <img
            src={ev.photo}
            alt={pick(ev.title)}
            style={{ objectPosition: ev.photoFocus }}
            className="kenburns h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#3B0613]/85 via-[#3B0613]/20 to-transparent" />
          <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
            <div>
              <p className="text-[9px] font-semibold tracking-[0.3em] text-gold">
                {pick(ev.day)}
              </p>
              <h3
                className="text-3xl leading-tight text-cream"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                {pick(ev.title)}
              </h3>
            </div>
            <span className="mb-1 flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-wine/70 text-gold backdrop-blur">
              <Icon size={18} />
            </span>
          </div>
        </div>

        <div className="p-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-charcoal">
            <span className="inline-flex items-center gap-1.5">
              <Clock3 size={13} className="text-crimson" />
              {pick(ev.time)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} className="text-crimson" />
              {[ev.subVenue && pick(ev.subVenue), ev.place.name].filter(Boolean).join(', ')}
            </span>
          </div>

          {ev.meal && (
            <p className="mt-1.5 inline-flex items-center gap-1.5 text-[12px] text-charcoal">
              <UtensilsCrossed size={13} className="text-crimson" />
              {pick(ev.meal)}
            </p>
          )}

          <p className="mt-3 text-[13px] leading-relaxed text-charcoal">
            {pick(ev.description)}
          </p>

          {/* Dress code swatches — pop in one by one when scrolled into view */}
          <p className="mt-4 text-center text-[9px] font-semibold uppercase tracking-[0.35em] text-[#9a7514]">
            {t('Dress Code', 'पोशाक')}
          </p>
          {(ev.dress.women || ev.dress.men) && (
            <div className="mt-2 grid grid-cols-2 gap-3">
              {ev.dress.women && (
                <DressRow label={t('Women', 'महिलाएँ')} text={ev.dress.women.text} swatches={ev.dress.women.swatches} />
              )}
              {ev.dress.men && (
                <DressRow
                  label={t('Men', 'पुरुष')}
                  text={ev.dress.men.text}
                  swatches={ev.dress.men.swatches}
                  offset={ev.dress.women?.swatches?.length ?? 0}
                />
              )}
            </div>
          )}
          {ev.dress.note && (
            <p className="mt-2 rounded-lg border border-gold/25 bg-parchment/60 p-2.5 text-center text-[12px] leading-relaxed text-charcoal">
              {pick(ev.dress.note)}
            </p>
          )}

          <div className="mt-5 grid grid-cols-2 gap-2">
            <a
              href={ev.place.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-gold-outline flex items-center justify-center gap-1.5"
            >
              <MapPin size={13} />
              {t('Directions', 'रास्ता')}
            </a>
            <button onClick={addCal} className="btn-gold-outline flex items-center justify-center gap-1.5">
              <CalendarPlus size={13} />
              {t('Add to Calendar', 'कैलेंडर में जोड़ें')}
            </button>
            <a
              href={ride.uber}
              target="_blank"
              rel="noreferrer"
              className={`btn-wine flex items-center justify-center gap-1.5 ${ride.ola ? '' : 'col-span-2'}`}
            >
              <Car size={13} />
              Uber
            </a>
            {ride.ola && (
              <a
                href={ride.ola}
                target="_blank"
                rel="noreferrer"
                className="btn-wine flex items-center justify-center gap-1.5"
              >
                <Car size={13} />
                Ola
              </a>
            )}
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

function DressRow({
  label,
  text,
  swatches = [],
  offset = 0,
}: {
  label: string;
  text: Bi;
  swatches?: { c: string; n: string }[];
  offset?: number;
}) {
  const { pick } = useLang();
  const [ref, inView] = useInView<HTMLDivElement>(0.6);
  return (
    <div ref={ref} className="rounded-lg border border-gold/25 bg-parchment/60 p-2.5">
      <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-crimson">
        {label}
      </p>
      {swatches.length > 0 && (
      <div className="mt-1.5 flex items-center">
        {swatches.map((s, i) => (
          <span
            key={s.c}
            title={s.n}
            className={`swatch -ml-1.5 h-7 w-7 rounded-full shadow-[0_2px_5px_rgba(0,0,0,.25)] ring-2 ring-[#fffaf2] first:ml-0 ${
              inView ? 'swatch-in' : ''
            }`}
            style={{
              background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,.45), transparent 45%), ${s.c}`,
              animationDelay: `${(offset + i) * 140}ms`,
              zIndex: swatches.length - i,
            }}
          />
        ))}
      </div>
      )}
      <p className="mt-1 text-[11px] leading-snug text-charcoal">{pick(text)}</p>
      {swatches.length > 0 && (
        <p className="mt-0.5 truncate text-[10px] text-charcoal/70">{swatches.map((s) => s.n).join(' · ')}</p>
      )}
    </div>
  );
}
