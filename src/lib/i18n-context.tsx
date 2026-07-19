'use client';

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import { type Lang, isRTL, langNames, langFlags, tt } from './i18n';

interface I18nContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  dir: 'ltr' | 'rtl';
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'en',
  setLang: () => {},
  t: (key) => key,
  dir: 'ltr',
});

export function useT() {
  return useContext(I18nContext);
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = localStorage.getItem('emdr-lang');
    if (saved === 'en' || saved === 'ru' || saved === 'he') return saved;
    return 'en';
  });

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem('emdr-lang', l);
    document.documentElement.dir = isRTL(l) ? 'rtl' : 'ltr';
    document.documentElement.lang = l;
  }, []);

  useEffect(() => {
    document.documentElement.dir = isRTL(lang) ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback((key: string, vars?: Record<string, string | number>) => tt(lang, key, vars), [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, t, dir: isRTL(lang) ? 'rtl' : 'ltr' }}>
      {children}
    </I18nContext.Provider>
  );
}

export { langNames, langFlags, isRTL };
export type { Lang };