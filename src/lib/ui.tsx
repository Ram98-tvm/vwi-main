import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

/**
 * Scroll-linked 3D tilt engine (lightweight rAF, no animation library).
 * Cards enter from the bottom tilted back, straighten at viewport center,
 * and tilt away as they exit upward.
 */
export function TiltCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      el.style.transform = 'none';
      el.style.opacity = '1';
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (r.bottom < -80 || r.top > vh + 80) return;
      // Normalised distance of the card's centre from the viewport centre
      // (+1 = entering at bottom, -1 = leaving at top). Tall cards use a capped
      // height so they straighten out while they are being read.
      const h = Math.min(r.height, vh * 0.6);
      const p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + h / 2);
      // Small flat zone around the centre, then ease into the tilt
      const dz = 0.15;
      const k = Math.min(1, Math.max(0, (Math.abs(p) - dz) / (1 - dz)));
      const e = k * k * (3 - 2 * k); // smoothstep
      let rx: number, sc: number, op: number;
      if (p >= 0) {
        rx = 12 * e; // entering from the bottom, tilted back
        sc = 1 - 0.06 * e;
        op = 1 - 0.15 * e; // stays mostly opaque so the 3D scene doesn't show through
      } else {
        rx = -8 * e; // exiting upward, tilting away
        sc = 1 - 0.04 * e;
        op = 1;
      }
      // perspective() lives in the transform itself so the 3D tilt survives any
      // wrapper that would otherwise flatten the parent's perspective context.
      el.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      el.style.opacity = op.toFixed(3);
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
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </div>
  );
}

/** Simple in-view fade-up for inner content. */
export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${seen ? 'reveal-in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/** Fires once when the element scrolls into view. */
// eslint-disable-next-line react-refresh/only-export-components
export function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}
