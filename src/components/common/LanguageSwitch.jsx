import { useLanguage } from '../../i18n/LanguageContext';

export const LanguageSwitch = () => {
  const { lang, setLang, languages, t } = useLanguage();
  const activeIndex = Math.max(0, languages.findIndex((l) => l.code === lang));

  return (
    <div
      role="group"
      aria-label={t('lang.label')}
      className="relative flex rounded-full border border-forest-700 bg-forest-950/80 p-1"
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-1 left-1 w-11 rounded-full bg-brand shadow-[0_0_18px_-4px_var(--color-brand)] transition-transform duration-300 ease-out"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />
      {languages.map(({ code, label, name }) => (
        <button
          key={code}
          type="button"
          lang={code}
          title={name}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`relative z-10 w-11 rounded-full py-1.5 text-xs font-extrabold tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright ${
            lang === code ? 'text-ink' : 'text-mist hover:text-chalk'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};
