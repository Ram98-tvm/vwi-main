import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'hi';

interface LangCtx {
  lang: Lang;
  toggle: () => void;
  t: (en: string, hi: string) => string;
  pick: (b: { en: string; hi: string }) => string;
}

const Ctx = createContext<LangCtx>({
  lang: 'en',
  toggle: () => {},
  t: (en) => en,
  pick: (b) => b.en,
});

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en');
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const value: LangCtx = {
    lang,
    toggle: () => setLang((l) => (l === 'en' ? 'hi' : 'en')),
    t: (en, hi) => (lang === 'hi' ? hi : en),
    pick: (b) => (lang === 'hi' ? b.hi : b.en),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useLang = () => useContext(Ctx);
