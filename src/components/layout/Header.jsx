import { useTray } from '../../context/TrayContext';
import { brand } from '../../data/brand';
import { useScrolledPast } from '../../hooks/useScrollPosition';
import { useLanguage } from '../../i18n/LanguageContext';
import { BrandMark } from '../common/BrandMark';
import { LanguageSwitch } from '../common/LanguageSwitch';

export const Header = () => {
  const scrolled = useScrolledPast(8);
  const { count, open } = useTray();
  const { t } = useLanguage();

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled ? 'border-forest-800 bg-ink/85 backdrop-blur-xl' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" aria-label={brand.fullName} className="rounded-xl focus-visible:outline-2 focus-visible:outline-brand-bright">
          <BrandMark />
        </a>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={open}
            aria-label={`${t('tray.title')} (${t('tray.count', count)})`}
            className="relative grid size-10 place-items-center rounded-full border border-forest-700 bg-forest-950/80 text-lg text-chalk transition-colors hover:border-brand hover:text-brand-bright focus-visible:outline-2 focus-visible:outline-brand-bright"
          >
            <i className="bi bi-bag" aria-hidden="true" />
            {count > 0 && (
              <span
                key={count}
                className="absolute -top-1 -right-1 grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-brand px-1 text-[0.7rem] font-extrabold text-ink tabular-nums"
              >
                {count}
              </span>
            )}
          </button>
          <LanguageSwitch />
        </div>
      </div>
    </header>
  );
};
