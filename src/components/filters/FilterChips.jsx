import { FILTERS } from '../../data/tags';
import { useLanguage } from '../../i18n/LanguageContext';

/** "Fuel Mode" — antrenman öncesi/sonrası, sıcak/soğuk, kafeinsiz hızlı filtreleri. */
export const FilterChips = ({ value, onChange, layout = 'scroll' }) => {
  const { t, tx } = useLanguage();
  const listClass =
    layout === 'wrap' ? 'flex flex-wrap gap-2' : 'scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 sm:-mx-6 sm:px-6';

  return (
    <fieldset>
      <legend className="mb-2.5 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.3em] text-moss">
        <i className="bi bi-lightning-charge text-brand" aria-hidden="true" />
        {t('filters.title')}
      </legend>
      <div className={listClass}>
        {FILTERS.map(({ id, icon, label }) => {
          const active = value === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright ${
                active
                  ? 'border-brand bg-brand/15 text-brand-bright'
                  : 'border-forest-800 bg-forest-950/60 text-mist hover:border-forest-600 hover:text-chalk'
              }`}
            >
              <i className={`bi ${icon}`} aria-hidden="true" />
              {tx(label)}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
};
