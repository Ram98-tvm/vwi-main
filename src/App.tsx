import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { LangProvider, useLang } from '@/lib/lang';
import { ToastProvider } from '@/lib/toast';
import { WEDDING, SHOW, MOMENTS, SITE, LOGO } from '@/config/site';
import { AudioToggle, PillBar } from '@/components/Controls';
import Envelope from '@/components/Envelope';
import Hero from '@/components/Hero';
import PetalReveal from '@/components/PetalReveal';
import Couple from '@/components/Couple';
import Story from '@/components/Story';
import Celebrations from '@/components/Celebrations';
import Livestream from '@/components/Livestream';
import Venue from '@/components/Venue';
import Moments from '@/components/Moments';
import TravelStay from '@/components/TravelStay';
import ShagunEnvelope from '@/components/ShagunEnvelope';
import Band from '@/components/Band';
import Watermark from '@/components/Watermark';
import CursorSparkle from '@/components/CursorSparkle';
import { stardustAt } from '@/lib/stardust';
import { SectionHeading } from '@/components/Story';
import { RotateCcw, Heart } from 'lucide-react';

// WebGL silk background — loaded after first paint so the envelope shows instantly
const Scene3D = lazy(() => import('@/components/Scene3D'));

export default function App() {
  // `opened`: the invitation is mounted (it starts rendering behind the
  // curtains as they part). `sealed`: the envelope overlay is still present.
  const [opened, setOpened] = useState(false);
  const [sealed, setSealed] = useState(true);

  useEffect(() => {
    document.title = SITE.title;
  }, []);

  const replay = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setOpened(false);
    setSealed(true);
  };

  return (
    <LangProvider>
     <ToastProvider>
      {/* Fixed 3D background */}
      <Suspense fallback={<div className="fixed inset-0 z-0 bg-[#16020a]" />}>
        <Scene3D opened={opened} />
      </Suspense>

      {/* Centered mobile-first app container */}
      <div className="relative z-10 min-h-screen w-full overflow-x-clip">
        <AppInner opened={opened} onReplay={replay} />
      </div>

      <AudioToggle />
      <PillBar />
      <CursorSparkle />
      {opened && !sealed && <Watermark />}

      {sealed && <Envelope onReveal={() => setOpened(true)} onDone={() => setSealed(false)} />}

      {/* Replay intro pill */}
      {opened && !sealed && <ReplayPill onReplay={replay} />}
     </ToastProvider>
    </LangProvider>
  );
}

function AppInner({
  opened,
  onReplay,
}: {
  opened: boolean;
  onReplay: () => void;
}) {
  if (!opened) return null;

  // Sections in order; hidden ones (SHOW in weddingConfig.ts) are skipped and
  // the wine / ivory rhythm re-alternates automatically.
  const sections: { id: string; show: boolean; width?: string; node: React.ReactNode }[] = [
    { id: 'reveal', show: SHOW.petalReveal, node: <PetalReveal /> },
    { id: 'couple', show: true, width: 'md:max-w-4xl', node: <Couple /> },
    { id: 'story', show: SHOW.story, width: 'md:max-w-4xl', node: <Story /> },
    { id: 'celebrations', show: true, width: 'md:max-w-6xl', node: <Celebrations /> },
    { id: 'livestream', show: SHOW.livestream, width: 'md:max-w-xl', node: <Livestream /> },
    { id: 'venue', show: SHOW.venue, width: 'md:max-w-3xl', node: <Venue /> },
    { id: 'moments', show: SHOW.moments && MOMENTS.length > 0, width: 'md:max-w-4xl', node: <Moments /> },
    { id: 'travel', show: SHOW.travel, width: 'md:max-w-5xl', node: <TravelStay /> },
    {
      id: 'shagun',
      show: SHOW.shagun,
      node: (
        <>
          <ShagunHeading />
          <ShagunEnvelope />
        </>
      ),
    },
  ];
  const visible = sections.filter((x) => x.show);

  return (
    <main>
      <div className="px-4">
        <Hero />
      </div>
      {visible.map((x, i) => (
        <Band
          key={x.id}
          id={x.id}
          tone={i % 2 === 0 ? 'cream' : 'wine'}
          roses={i % 4 === 0 ? 'left' : 'right'}
          width={x.width}
        >
          {x.node}
        </Band>
      ))}
      <Band tone={visible.length % 2 === 0 ? 'cream' : 'wine'} className="!pb-36" width="md:max-w-xl">
        <Footer onReplay={onReplay} />
      </Band>
    </main>
  );
}

function ShagunHeading() {
  const { t } = useLang();
  return <SectionHeading title={t('Shagun', 'शगुन')} kicker={t('With gratitude', 'आभार सहित')} />;
}

function ReplayPill({ onReplay }: { onReplay: () => void }) {
  const { t } = useLang();
  // Only shown near the top so it never sits over the cards while reading;
  // the footer has its own Replay button.
  const [atTop, setAtTop] = useState(true);
  useEffect(() => {
    const on = () => setAtTop(window.scrollY < window.innerHeight * 0.5);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <button
      onClick={onReplay}
      tabIndex={atTop ? 0 : -1}
      aria-hidden={!atTop}
      className={`fixed left-3 top-3 z-40 flex items-center gap-1.5 rounded-full border border-gold/40 bg-wine/70 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-widest text-gold backdrop-blur-md transition duration-300 hover:bg-wine/90 ${
        atTop ? 'opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
      }`}
    >
      <RotateCcw size={12} />
      {t('Replay Intro', 'फिर से देखें')}
    </button>
  );
}

function Footer({ onReplay }: { onReplay: () => void }) {
  const { t, pick } = useLang();
  const names = useRef<HTMLParagraphElement>(null);

  // Closing flourish: one gold stardust burst around the names the first time
  // the footer comes fully into view.
  useEffect(() => {
    const el = names.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        window.setTimeout(() => {
          const r = el.getBoundingClientRect();
          stardustAt(r.left + r.width / 2, r.top + r.height / 2);
        }, 250);
      },
      { threshold: 1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <footer className="damask relative overflow-hidden rounded-2xl border border-gold/40 bg-crimson p-8 text-center shadow-xl">
      {LOGO.markGold ? (
        <img src={LOGO.markGold} alt="" className="mx-auto w-20" />
      ) : (
        <Heart size={18} className="mx-auto text-gold" fill="currentColor" />
      )}
      <p
        ref={names}
        className="gold-foil mt-3 text-3xl md:text-4xl"
        style={{ fontFamily: 'var(--font-script)' }}
      >
        {WEDDING.couple.names}
      </p>
      <p className="mt-2 text-[11px] uppercase tracking-[0.35em] text-gold/90">
        {WEDDING.dateShort} · {WEDDING.venue.city}
      </p>
      <p className="mx-auto mt-4 max-w-[300px] text-xs leading-relaxed text-cream/75">
        {pick(WEDDING.wording.footer)}
      </p>
      <button
        onClick={onReplay}
        className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-gold/50 px-4 py-2 text-[10px] font-semibold uppercase tracking-widest text-gold transition hover:bg-gold/15"
      >
        <RotateCcw size={12} />
        {t('Replay Intro', 'फिर से देखें')}
      </button>
    </footer>
  );
}
