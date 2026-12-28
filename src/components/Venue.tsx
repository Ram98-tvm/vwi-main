import { MapPin, Car } from 'lucide-react';
import { WEDDING } from '@/config/site';
import { useLang } from '@/lib/lang';
import { TiltCard, Reveal } from '@/lib/ui';
import { SectionHeading } from './Story';

export default function Venue() {
  const { t } = useLang();
  const ride = WEDDING.venue;

  return (
    <div>
      <SectionHeading
        title={t('The Venue', 'स्थल')}
        kicker={t('Where we say yes', 'जहाँ हम हामी भरेंगे')}
      />

      <TiltCard className="mx-auto mt-8 w-full">
        <div className="card-cream overflow-hidden rounded-2xl">
          <div className="relative h-48 overflow-hidden md:h-72">
            <img
              src={WEDDING.venue.photo}
              alt={WEDDING.venue.name}
              className="kenburns h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3B0613]/85 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4">
              <h3
                className="text-2xl text-cream"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                {WEDDING.venue.name}
              </h3>
              <p className="text-[11px] text-cream/85">{WEDDING.venue.address}</p>
            </div>
          </div>

          <div className="p-4">
            <Reveal>
              <div className="overflow-hidden rounded-xl border border-gold/30">
                <iframe
                  title="Venue map"
                  src={WEDDING.venue.mapEmbed}
                  className="h-56 w-full md:h-80"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <a
                href={WEDDING.venue.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-gold-outline col-span-2 flex items-center justify-center gap-1.5"
              >
                <MapPin size={13} />
                {t('Directions', 'रास्ता')}
              </a>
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
        </div>
      </TiltCard>
    </div>
  );
}
