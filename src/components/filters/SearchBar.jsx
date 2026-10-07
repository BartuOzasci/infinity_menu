import { useEffect, useId, useRef } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';

export const SearchBar = ({ value, onChange, resultCount, showCount }) => {
  const { t } = useLanguage();
  const inputRef = useRef(null);
  const id = useId();

  // "/" kısayolu: görünür olan arama kutusuna odaklan
  useEffect(() => {
    const onKey = (event) => {
      const input = inputRef.current;
      const typing = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
      if (event.key !== '/' || typing || !input?.offsetParent) return;
      event.preventDefault();
      input.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div role="search">
      <label htmlFor={id} className="sr-only">
        {t('search.label')}
      </label>
      <div className="group relative">
        <i
          className="bi bi-search pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-mist transition-colors group-focus-within:text-brand-bright"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          id={id}
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && onChange('')}
          placeholder={t('search.placeholder')}
          autoComplete="off"
          enterKeyHint="search"
          className="h-12 w-full rounded-2xl border border-forest-700 bg-forest-950/80 pl-11 pr-11 text-[0.95rem] font-semibold text-chalk placeholder:text-moss outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/20 [&::-webkit-search-cancel-button]:hidden"
        />
        {value ? (
          <button
            type="button"
            onClick={() => {
              onChange('');
              inputRef.current?.focus();
            }}
            aria-label={t('search.clear')}
            className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-mist hover:bg-forest-800 hover:text-chalk"
          >
            <i className="bi bi-x-lg" aria-hidden="true" />
          </button>
        ) : (
          <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-md border border-forest-700 px-2 py-0.5 font-sans text-xs text-moss lg:block">
            /
          </kbd>
        )}
      </div>
      {showCount && (
        <p className="mt-2 px-1 text-xs font-semibold text-mist" aria-live="polite">
          {t('search.results', resultCount)}
        </p>
      )}
    </div>
  );
};
