import { useEffect, useRef } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import { CategoryArt } from '../illustrations/CategoryArt';
import { sectionId } from '../menu/sectionId';

const scrollToSection = (id) => document.getElementById(sectionId(id))?.scrollIntoView({ behavior: 'smooth', block: 'start' });

/** Mobil: yatay kayan, yapışkan kategori şeridi. */
const CategoryBar = ({ categories, activeId, className = '' }) => {
  const { tx, t } = useLanguage();
  const scrollerRef = useRef(null);

  // Aktif çipi yatayda ortala (sayfayı dikeyde kaydırmadan)
  useEffect(() => {
    const scroller = scrollerRef.current;
    const chip = scroller?.querySelector('[aria-current="true"]');
    if (!scroller || !chip) return;
    const left = chip.offsetLeft - scroller.clientWidth / 2 + chip.clientWidth / 2;
    scroller.scrollTo({ left, behavior: 'smooth' });
  }, [activeId]);

  return (
    <nav
      aria-label={t('nav.title')}
      className={`sticky top-16 z-30 -mx-4 border-b border-forest-800 bg-ink/85 backdrop-blur-xl sm:-mx-6 ${className}`}
    >
      <ul ref={scrollerRef} className="scrollbar-none relative flex gap-2 overflow-x-auto px-4 py-3 sm:px-6">
        {categories.map(({ id, title, art }) => {
          const active = sectionId(id) === activeId;
          return (
            <li key={id} className="shrink-0">
              <button
                type="button"
                aria-current={active || undefined}
                onClick={() => scrollToSection(id)}
                className={`flex items-center gap-2 rounded-full border py-1.5 pl-2 pr-4 text-sm font-bold whitespace-nowrap transition-colors ${
                  active
                    ? 'border-brand bg-brand text-ink'
                    : 'border-forest-700 bg-forest-950 text-mist hover:border-forest-600 hover:text-chalk'
                }`}
              >
                <CategoryArt name={art} className="size-6" strokeWidth={2.8} />
                {tx(title)}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

/** Masaüstü: yan sütunda dikey liste. */
const CategoryRail = ({ categories, activeId, numberOf }) => {
  const { tx, t } = useLanguage();

  return (
    <nav aria-label={t('nav.title')}>
      <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.3em] text-moss">{t('nav.title')}</p>
      <ul className="flex flex-col gap-1">
        {categories.map(({ id, title, art, items }) => {
          const active = sectionId(id) === activeId;
          return (
            <li key={id}>
              <button
                type="button"
                aria-current={active || undefined}
                onClick={() => scrollToSection(id)}
                className={`group relative flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors ${
                  active ? 'bg-forest-900 text-chalk' : 'text-mist hover:bg-forest-950 hover:text-chalk'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-2 left-0 w-1 rounded-full bg-brand transition-opacity ${active ? 'opacity-100' : 'opacity-0'}`}
                />
                <span className={`font-display text-sm tabular-nums ${active ? 'text-brand' : 'text-forest-600'}`}>
                  {numberOf(id)}
                </span>
                <CategoryArt name={art} className={`size-6 ${active ? 'text-brand-bright' : ''}`} strokeWidth={2.6} />
                <span className="flex-1 text-sm font-bold">{tx(title)}</span>
                <span className="text-xs font-semibold text-moss tabular-nums">{items.length}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export const CategoryNav = ({ variant = 'bar', ...props }) =>
  variant === 'rail' ? <CategoryRail {...props} /> : <CategoryBar {...props} />;
