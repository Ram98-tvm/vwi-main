import { MapPin, Car, Phone } from 'lucide-react';
import { VENUES } from '@/config/site';
import { useLang } from '@/lib/lang';
import { TiltCard, Reveal } from '@/lib/ui';
import { SectionHeading } from './Story';

export default function Venue() {
  const { t } = useLang();
  const many = VENUES.length > 1;

  return (
    <div>
      <SectionHeading
        title={many ? t('The Venues', 'स्थल') : t('The Venue', 'स्थल')}
        kicker={t('Where we say yes', 'जहाँ हम हामी भरेंगे')}
      />

      <div className={`mt-8 grid gap-8 ${many ? 'md:grid-cols-2' : ''}`}>
        {VENUES.map((v) => (
          <VenueCard key={v.name} v={v} />
        ))}
      </div>
    </div>
  );
}

function VenueCard({ v }: { v: (typeof VENUES)[number] }) {
  const { t, pick } = useLang();

  return (
    <TiltCard className="mx-auto h-full w-full">
      <div className="card-cream h-full overflow-hidden rounded-2xl">
        <div className="relative h-48 overflow-hidden md:h-60">
          {v.photo && (
            <img src={v.photo} alt={v.name} className="kenburns h-full w-full object-cover" loading="lazy" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#3B0613]/85 to-transparent" />
          <div className="absolute bottom-3 left-4 right-4">
            <h3 className="text-2xl text-cream" style={{ fontFamily: 'var(--font-script)' }}>
              {v.name}
            </h3>
            <p className="text-[11px] text-cream/85">{v.address}</p>
          </div>
        </div>

        <div className="p-4">
          {/* Which events happen here */}
          <div className="mb-3 flex flex-wrap justify-center gap-1.5">
            {v.events.map((e) => (
              <span
                key={e.en}
                className="rounded-full border border-gold/40 bg-parchment/70 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-crimson"
              >
                {pick(e)}
              </span>
            ))}
          </div>

          <Reveal>
            <div className="overflow-hidden rounded-xl border border-gold/30">
              <iframe
                title={`${v.name} map`}
                src={v.mapEmbed}
                className="h-56 w-full md:h-64"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <a
              href={v.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className={`btn-gold-outline flex items-center justify-center gap-1.5 ${v.phone ? '' : 'col-span-2'}`}
            >
              <MapPin size={13} />
              {t('Directions', 'रास्ता')}
            </a>
            {v.phone && (
              <a
                href={`tel:${v.phone.replace(/\s+/g, '')}`}
                className="btn-gold-outline flex items-center justify-center gap-1.5"
              >
                <Phone size={13} />
                {t('Call', 'कॉल करें')}
              </a>
            )}
            <a
              href={v.uber}
              target="_blank"
              rel="noreferrer"
              className={`btn-wine flex items-center justify-center gap-1.5 ${v.ola ? '' : 'col-span-2'}`}
            >
              <Car size={13} />
              Uber
            </a>
            {v.ola && (
              <a
                href={v.ola}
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
      </div>
    </TiltCard>
  );
}
