import { useState } from 'react';
import { Play, BellPlus, Video } from 'lucide-react';
import { WEDDING } from '@/config/site';
import { useLang } from '@/lib/lang';
import { downloadIcs } from '@/lib/ics';
import { TiltCard, Reveal } from '@/lib/ui';

export default function Livestream() {
  const { t, pick } = useLang();
  const [reminded, setReminded] = useState(false);

  const remind = () => {
    downloadIcs({
      uid: 'wedding-livestream',
      title: `Live: ${WEDDING.couple.names} Wedding`,
      description: 'Join the livestream: ' + WEDDING.livestream.url,
      location: 'Online',
      start: WEDDING.livestream.start,
      end: WEDDING.livestream.end,
    });
    setReminded(true);
  };

  return (
    <TiltCard className="mx-auto w-full">
      <div className="damask relative overflow-hidden rounded-2xl border border-gold/40 bg-crimson shadow-xl">
        <div className="p-5">
          <Reveal className="text-center">
            <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.4em] text-gold">
              <Video size={13} />
              {t('Watch Us Live', 'सीधा प्रसारण')}
            </p>
            <h3
              className="mt-2 text-3xl text-cream"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              {t('With love, from afar', 'दूर से, प्रेम सहित')}
            </h3>
            <p className="mx-auto mt-2 max-w-[300px] text-[13px] leading-relaxed text-cream/85">
              {pick(WEDDING.wording.livestream)}
            </p>
          </Reveal>

          {/* Stylized video preview */}
          <a
            href={WEDDING.livestream.url}
            target="_blank"
            rel="noreferrer"
            className="group relative mt-5 block overflow-hidden rounded-xl border border-gold/30"
          >
            <img
              src={WEDDING.livestream.photo}
              alt="Wedding livestream preview"
              className="h-44 w-full object-cover transition duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-[#3B0613]/55">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/70 bg-wine/70 text-gold backdrop-blur transition group-hover:scale-110">
                <Play size={22} className="ml-0.5" fill="currentColor" />
              </span>
            </div>
            <span className="absolute left-3 top-3 rounded bg-crimson/90 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-widest text-gold">
              ● {t('Live', 'लाइव')} · {pick(WEDDING.livestream.label)}
            </span>
          </a>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <a
              href={WEDDING.livestream.url}
              target="_blank"
              rel="noreferrer"
              className="btn-gold flex items-center justify-center gap-1.5"
            >
              <Play size={14} />
              {t('Watch Live', 'लाइव देखें')}
            </a>
            <button
              onClick={remind}
              className={`btn-gold-outline flex items-center justify-center gap-1.5 !border-gold !text-gold ${
                reminded ? '!bg-gold/20' : ''
              }`}
            >
              <BellPlus size={14} />
              {reminded ? t('Reminder Set', 'रिमाइंडर सेट') : t('Remind Me', 'याद दिलाएँ')}
            </button>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
