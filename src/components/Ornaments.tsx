/* Decorative gold line-art: filigree card corners and a slow mandala. */

function Corner() {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeLinecap="round" className="h-full w-full">
      {/* framing line that curls around the corner */}
      <path d="M3 46 V18 C3 9 9 3 18 3 H46" strokeWidth="1.1" />
      <path d="M7 44 V20 C7 12.5 12.5 7 20 7 H44" strokeWidth=".6" opacity=".7" />
      {/* inner scroll */}
      <path d="M11 30 C11 19 15 13 22 11.5" strokeWidth=".9" />
      <path d="M12.5 22 C16.5 22 19 19 19 15.5 C19 12.8 16.8 11.5 14.8 12.3 C12.8 13.1 12.8 15.8 14.8 16.3" strokeWidth=".9" />
      <circle cx="14.6" cy="14.4" r="1.5" fill="currentColor" stroke="none" />
      {/* leaves along the edges */}
      <path d="M27 5 q5 -3.6 10 0 q-5 3.6 -10 0z" fill="currentColor" stroke="none" opacity=".75" />
      <path d="M5 27 q-3.6 5 0 10 q3.6 -5 0 -10z" fill="currentColor" stroke="none" opacity=".75" />
      <circle cx="41" cy="5" r=".9" fill="currentColor" stroke="none" />
      <circle cx="5" cy="41" r=".9" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Gold filigree in all four corners of the nearest positioned parent. */
export function Filigree({ className = 'text-[#b98d1c]/70', inset = '0.5rem' }: { className?: string; inset?: string }) {
  const pos = [
    { top: inset, left: inset, transform: undefined },
    { top: inset, right: inset, transform: 'scaleX(-1)' },
    { bottom: inset, left: inset, transform: 'scaleY(-1)' },
    { bottom: inset, right: inset, transform: 'scale(-1,-1)' },
  ];
  return (
    <>
      {pos.map((p, i) => (
        <span
          key={i}
          aria-hidden
          className={`pointer-events-none absolute z-[1] h-9 w-9 md:h-11 md:w-11 ${className}`}
          style={p}
        >
          <Corner />
        </span>
      ))}
    </>
  );
}

/** Fine gold mandala line-art, slowly rotating (used behind section titles). */
export function Mandala({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      className={`mandala-spin pointer-events-none ${className}`}
    >
      <circle cx="100" cy="100" r="97" strokeWidth=".5" />
      <circle cx="100" cy="100" r="90" strokeWidth=".4" strokeDasharray="1.5 3" />
      <circle cx="100" cy="100" r="58" strokeWidth=".5" />
      <circle cx="100" cy="100" r="30" strokeWidth=".5" />
      <circle cx="100" cy="100" r="10" strokeWidth=".6" />
      {Array.from({ length: 16 }, (_, i) => (
        <path
          key={`p${i}`}
          d="M100 12 C109 30 109 46 100 58 C91 46 91 30 100 12Z"
          strokeWidth=".55"
          transform={`rotate(${i * 22.5} 100 100)`}
        />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <path
          key={`q${i}`}
          d="M100 42 C106 52 106 62 100 70 C94 62 94 52 100 42Z"
          strokeWidth=".5"
          transform={`rotate(${i * 45 + 22.5} 100 100)`}
        />
      ))}
      {Array.from({ length: 32 }, (_, i) => {
        const a = (i / 32) * Math.PI * 2;
        return <circle key={`d${i}`} cx={100 + Math.cos(a) * 76} cy={100 + Math.sin(a) * 76} r=".9" fill="currentColor" stroke="none" />;
      })}
    </svg>
  );
}
