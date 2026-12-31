import { useState } from 'react';
import { Plane, TrainFront, Hotel, Copy, Check, Bus, Sun } from 'lucide-react';
import { WEDDING } from '@/config/site';
import { useLang } from '@/lib/lang';
import { useToast } from '@/lib/toast';
import { copyText } from '@/lib/clipboard';
import { TiltCard, Reveal } from '@/lib/ui';
import { SectionHeading } from './Story';

export default function TravelStay() {
  const { t, pick } = useLang();

  const cards = [
    {
      icon: Plane,
      title: t('By Air', 'हवाई मार्ग'),
      body: pick(WEDDING.travel.airport),
    },
    {
      icon: TrainFront,
      title: t('By Rail', 'रेल मार्ग'),
      body: pick(WEDDING.travel.railway),
    },
    {
      icon: Hotel,
      title: t('Stay With Us', 'ठहरने का स्थान'),
      body: `${WEDDING.travel.hotel.name} — ${pick(WEDDING.travel.hotel.note)}${
        WEDDING.travel.hotel.phone ? ` (${WEDDING.travel.hotel.phone})` : ''
      }`,
    },
    {
      icon: Bus,
      title: t('Transfers', 'आवागमन'),
      body: pick(WEDDING.travel.transfers),
    },
    {
      icon: Sun,
      title: t('Good to Know', 'ध्यान रखें'),
      body: pick(WEDDING.travel.goodToKnow),
    },
  ];

  return (
    <div>
      <SectionHeading
        title={t('Travel & Stay', 'यात्रा एवं प्रवास')}
        kicker={t('We will take care of you', 'हम आपका ध्यान रखेंगे')}
      />
      <div className="mt-8 space-y-4 md:grid md:grid-cols-2 md:gap-5 lg:grid-cols-3 md:space-y-0">
        {cards.map((c, i) => (
          <TiltCard key={i} className="mx-auto w-full md:h-full">
            <Reveal className="md:h-full">
              <div className="card-cream relative flex items-start gap-4 rounded-xl p-5 md:h-full md:flex-col md:items-center md:p-6 md:text-center">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-wine/5 text-crimson">
                  <c.icon size={19} />
                </span>
                <div>
                  <h3 className="text-base font-semibold tracking-wide text-wine">
                    {c.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-charcoal">
                    {c.body}
                  </p>
                </div>
              </div>
            </Reveal>
          </TiltCard>
        ))}
      </div>
    </div>
  );
}

/** Shagun details — shown inside the envelope sheet (see ShagunEnvelope). */
export function ShagunContent() {
  const { t, pick } = useLang();
  const onToast = useToast();
  const [copied, setCopied] = useState(false);
  const touch =
    typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
  const upiLink = `upi://pay?pa=${encodeURIComponent(WEDDING.upi.id)}&pn=${encodeURIComponent(
    WEDDING.upi.name
  )}&cu=INR`;

  const copy = async () => {
    if (await copyText(WEDDING.upi.id)) {
      setCopied(true);
      onToast(t('UPI ID copied', 'यूपीआई आईडी कॉपी हो गई'));
      setTimeout(() => setCopied(false), 2600);
    } else {
      onToast(t('Could not copy', 'कॉपी नहीं हो सका'));
    }
  };

  return (
    <div className="text-center">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-gold/60 shadow-[inset_0_0_0_4px_#fffaf2,inset_0_0_0_5px_rgba(212,175,55,.4)]">
        <span className="gold-foil-deep text-2xl" style={{ fontFamily: 'var(--font-script)' }}>
          {WEDDING.couple.monogram}
        </span>
      </div>

      <h3 className="mt-4 text-3xl text-wine" style={{ fontFamily: 'var(--font-script)' }}>
        {t('Shagun', 'शगुन')}
      </h3>
      <p className="mx-auto mt-3 max-w-[300px] text-[13px] leading-relaxed text-charcoal">
        {pick(WEDDING.wording.shagun)}
      </p>

      <div className="mt-5 rounded-xl border border-gold/40 bg-parchment/70 p-4">
        <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-crimson">
          {t('UPI ID', 'यूपीआई आईडी')}
        </p>
        <p className="mt-1 select-all break-all font-serif text-lg font-semibold text-charcoal">
          {WEDDING.upi.id}
        </p>
        <button
          onClick={copy}
          className={`btn-wine mx-auto mt-3 flex w-full items-center justify-center gap-1.5 !rounded-full !py-2.5 ${
            copied ? '!from-[#2f6b3a] !to-[#1f4a28]' : ''
          }`}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? t('Copied', 'कॉपी हुआ') : t('Copy UPI ID', 'कॉपी करें')}
        </button>
        {touch && (
          <a href={upiLink} className="btn-gold-outline mt-2 flex w-full items-center justify-center !rounded-full !py-2.5">
            {t('Open UPI App', 'यूपीआई ऐप खोलें')}
          </a>
        )}
      </div>
      <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-charcoal/60">
        {WEDDING.upi.name}
      </p>
    </div>
  );
}
