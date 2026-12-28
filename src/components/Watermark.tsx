import { BRAND } from '@/config/site';

/**
 * Planner's logo, floating bottom-right like a watermark. Transparent — a
 * faint ivory glow hugging the logo's own shapes keeps dark lettering legible
 * on the wine background.
 * Phones: just above the centred pill bar (which spans most of the width).
 * Tablets/desktop: beside it.
 */
export default function Watermark() {
  if (!BRAND.show || !BRAND.logo) return null;
  return (
    <div
      className="fade-in-late pointer-events-none fixed right-3 z-40 bottom-[calc(max(0.75rem,env(safe-area-inset-bottom))+3.75rem)] md:bottom-4 md:right-4"
    >
      <a
        href={BRAND.url}
        target="_blank"
        rel="noreferrer"
        aria-label={`${BRAND.name} — wedding planners`}
        title={BRAND.name}
        className="pointer-events-auto block w-[80px] opacity-80 transition duration-300 hover:-translate-y-0.5 hover:opacity-100 md:w-[116px]"
      >
        <img
          src={BRAND.logo}
          alt={BRAND.name}
          className="block h-auto w-full"
          style={{
            filter:
              'drop-shadow(0 0 1px rgba(255,250,242,.9)) drop-shadow(0 0 4px rgba(255,250,242,.35))',
          }}
          draggable={false}
        />
      </a>
    </div>
  );
}
