import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { EN_TRANSLATIONS } from './en';
import { Language, TranslationDictionary } from './types';

const LANG_STORAGE_KEY = 'tgm_gandhinagar_lang';

const DICTIONARY_CACHE: Partial<Record<Language, TranslationDictionary>> = {
  en: EN_TRANSLATIONS,
};

const LOCALE_FONT_URLS: Partial<Record<Language, string>> = {
  gu: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Gujarati:wght@400;500;600;700&family=Noto+Serif+Gujarati:wght@500;600;700&display=swap',
  hi: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@500;600;700&display=swap',
};

function ensureLocaleFont(lang: Language) {
  if (typeof document === 'undefined') return;
  const href = LOCALE_FONT_URLS[lang];
  if (!href) return;
  const selector = `link[data-locale-font="${lang}"]`;
  if (document.head.querySelector(selector)) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  link.setAttribute('data-locale-font', lang);
  document.head.appendChild(link);
}

async function loadDictionary(lang: Language): Promise<TranslationDictionary> {
  const cached = DICTIONARY_CACHE[lang];
  if (cached) return cached;

  if (lang === 'gu') {
    const mod = await import('./gu');
    DICTIONARY_CACHE.gu = mod.GU_TRANSLATIONS;
    return mod.GU_TRANSLATIONS;
  }

  if (lang === 'hi') {
    const mod = await import('./hi');
    DICTIONARY_CACHE.hi = mod.HI_TRANSLATIONS;
    return mod.HI_TRANSLATIONS;
  }

  return EN_TRANSLATIONS;
}

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationDictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function detectInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'gu' || saved === 'hi') {
      return saved;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(detectInitialLanguage);
  const [dictionary, setDictionary] = useState<TranslationDictionary>(
    () => DICTIONARY_CACHE[language] || EN_TRANSLATIONS
  );

  useEffect(() => {
    let cancelled = false;
    ensureLocaleFont(language);

    const cached = DICTIONARY_CACHE[language];
    if (cached) {
      setDictionary(cached);
      document.documentElement.lang = language;
      document.title = cached.meta.pageTitle;
      return;
    }

    void loadDictionary(language).then((dict) => {
      if (cancelled) return;
      setDictionary(dict);
      document.documentElement.lang = language;
      document.title = dict.meta.pageTitle;
    });

    return () => {
      cancelled = true;
    };
  }, [language]);

  const setLanguage = useCallback((nextLang: Language) => {
    ensureLocaleFont(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage write errors
    }

    if (DICTIONARY_CACHE[nextLang]) {
      setLanguageState(nextLang);
      return;
    }

    void loadDictionary(nextLang).then(() => {
      setLanguageState(nextLang);
    });
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage,
      t: dictionary,
    }),
    [language, setLanguage, dictionary]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
