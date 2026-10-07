import { createContext, useCallback, useContext, useEffect, useMemo } from 'react';
import { usePersistentState } from '../hooks/usePersistentState';
import { localize } from '../utils/localize';
import { DEFAULT_LANGUAGE, LANGUAGES, translations } from './translations';

const LanguageContext = createContext(null);

const detectLanguage = () => {
  const browser = typeof navigator !== 'undefined' ? navigator.language?.slice(0, 2) : null;
  return LANGUAGES.some((l) => l.code === browser) ? browser : DEFAULT_LANGUAGE;
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = usePersistentState('infinity.lang', detectLanguage);

  // <html lang> güncellenir → CSS text-transform Türkçe "i/İ" kurallarını doğru uygular.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  /** Arayüz metni: t('tray.title') veya t('section.items', 12) */
  const t = useCallback(
    (key, ...args) => {
      const entry = translations[lang]?.[key] ?? translations[DEFAULT_LANGUAGE][key] ?? key;
      return typeof entry === 'function' ? entry(...args) : entry;
    },
    [lang],
  );

  /** Veri metni: tx(item.name) */
  const tx = useCallback((value) => localize(value, lang), [lang]);

  /**
   * Metnin dili: düz string (Espresso, Protein Shake…) standart İngilizce isimdir → 'en'.
   * <span lang={langOf(item.name)}> sayesinde Türkçe modda "Iced" → "İCED" hatası olmaz.
   */
  const langOf = useCallback((value) => (typeof value === 'string' ? 'en' : lang), [lang]);

  const value = useMemo(
    () => ({ lang, setLang, t, tx, langOf, languages: LANGUAGES }),
    [lang, setLang, t, tx, langOf],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return context;
};
