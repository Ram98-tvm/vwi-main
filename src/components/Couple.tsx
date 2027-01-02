import { WEDDING, COUPLE_PHOTO, COUPLE_PHOTO_FOCUS, LOGO } from '@/config/site';
import { useLang } from '@/lib/lang';
import { TiltCard, Reveal } from '@/lib/ui';
import Countdown from './Countdown';

export default function Couple() {
  const { t, pick } = useLang();

  return (
    <div className="space-y-8 md:grid md:grid-cols-2 md:items-center md:gap-10 md:space-y-0">
      <TiltCard className="mx-auto w-full">
        <div className="card-cream double-border rounded-2xl overflow-hidden text-center">
          <div className="relative">
            <div className="h-64 overflow-hidden md:h-72">
              <img
                src={COUPLE_PHOTO}
                alt={WEDDING.couple.names}
                style={{ objectPosition: COUPLE_PHOTO_FOCUS }}
                className="kenburns h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#3B0613]/70 via-transparent to-transparent" />
            {!LOGO.full && (
              <div
                className="gold-foil absolute -bottom-5 left-1/2 -translate-x-1/2 text-4xl"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                {WEDDING.couple.monogram}
              </div>
            )}
          </div>
          <div className="px-6 pb-7 pt-9">
            <Reveal>
              <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-crimson">
                {t('The Couple', 'जोड़ा')}
              </p>
              {LOGO.full ? (
                <h2 className="mt-3">
                  <img src={LOGO.full} alt={WEDDING.couple.names} className="mx-auto w-full max-w-[280px]" />
                </h2>
              ) : (
                <h2
                  className="mt-2 text-3xl text-wine"
                  style={{ fontFamily: 'var(--font-script)' }}
                >
                  {WEDDING.couple.groom} & {WEDDING.couple.bride}
                </h2>
              )}
              <p className="mx-auto mt-4 max-w-[300px] text-sm leading-relaxed text-charcoal">
                {pick(WEDDING.wording.invitation)}
              </p>
              <p
                className="mt-4 text-sm italic text-crimson/90"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                {pick(WEDDING.wording.signOff)}
              </p>
            </Reveal>
          </div>
        </div>
      </TiltCard>

      <TiltCard className="mx-auto w-full">
        <Countdown />
      </TiltCard>
    </div>
  );
}
