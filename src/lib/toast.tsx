import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import { Check } from 'lucide-react';

const Ctx = createContext<(msg: string) => void>(() => {});

/** Single app-wide toast, used by Share, Copy UPI ID, etc. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  const show = useCallback((m: string) => {
    setMsg(m);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMsg(null), 2400);
  }, []);

  return (
    <Ctx.Provider value={show}>
      {children}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-24 left-1/2 z-[80] -translate-x-1/2 transition-all duration-300 ${
          msg ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
      >
        {msg && (
          <div className="flex items-center gap-2 whitespace-nowrap rounded-full border border-gold/40 bg-wine/95 px-5 py-2.5 text-sm text-cream shadow-xl backdrop-blur">
            <Check size={14} className="text-gold" />
            {msg}
          </div>
        )}
      </div>
    </Ctx.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useToast = () => useContext(Ctx);
