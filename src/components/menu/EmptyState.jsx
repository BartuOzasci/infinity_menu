import { useLanguage } from '../../i18n/LanguageContext';

export const EmptyState = ({ onReset }) => {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col items-center rounded-[2rem] border border-dashed border-forest-700 px-6 py-16 text-center">
      <i className="bi bi-infinity text-5xl text-brand" aria-hidden="true" />
      <h2 className="mt-4 font-display text-3xl uppercase tracking-wide text-chalk">{t('empty.title')}</h2>
      <p className="mt-2 max-w-sm text-sm text-mist">{t('empty.text')}</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 rounded-full border border-brand px-5 py-2 text-sm font-extrabold text-brand-bright transition-colors hover:bg-brand hover:text-ink"
      >
        {t('empty.reset')}
      </button>
    </div>
  );
};
