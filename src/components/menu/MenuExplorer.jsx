import { useDeferredValue, useMemo, useState } from 'react';
import { categories } from '../../data/menu';
import { DEFAULT_FILTER } from '../../data/tags';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { useLanguage } from '../../i18n/LanguageContext';
import { countItems, filterMenu } from '../../utils/menuFilter';
import { FilterChips } from '../filters/FilterChips';
import { SearchBar } from '../filters/SearchBar';
import { CategoryNav } from '../navigation/CategoryNav';
import { EmptyState } from './EmptyState';
import { FeatureSection } from './FeatureSection';
import { MenuSection } from './MenuSection';
import { MENU_ANCHOR, sectionId } from './sectionId';

/** Kategori numarası menüdeki gerçek sırasından gelir; filtrelemede değişmez. */
const numberOf = (categoryId) => String(categories.findIndex((c) => c.id === categoryId) + 1).padStart(2, '0');

/** Menü gezgini: arama + Fuel Mode filtresi + kategori gezinmesi + bölümler. */
export const MenuExplorer = ({ onOpenItem }) => {
  const { lang } = useLanguage();
  const [query, setQuery] = useState('');
  const [filterId, setFilterId] = useState(DEFAULT_FILTER);
  const deferredQuery = useDeferredValue(query);

  const visible = useMemo(
    () => filterMenu(categories, { query: deferredQuery, filterId, lang }),
    [deferredQuery, filterId, lang],
  );
  const activeId = useScrollSpy(visible.map((c) => sectionId(c.id)), 160);
  const isFiltering = query.trim() !== '' || filterId !== DEFAULT_FILTER;

  const reset = () => {
    setQuery('');
    setFilterId(DEFAULT_FILTER);
  };

  const controls = (filterLayout) => (
    <div className="flex flex-col gap-5">
      <SearchBar value={query} onChange={setQuery} resultCount={countItems(visible)} showCount={isFiltering} />
      <FilterChips value={filterId} onChange={setFilterId} layout={filterLayout} />
    </div>
  );

  return (
    <div id={MENU_ANCHOR} className="mx-auto max-w-6xl scroll-mt-20 px-4 sm:px-6 lg:grid lg:grid-cols-[17rem_1fr] lg:gap-10">
      <aside className="hidden lg:block">
        <div className="sticky top-24 flex flex-col gap-8">
          {controls('wrap')}
          <CategoryNav variant="rail" categories={visible} activeId={activeId} numberOf={numberOf} />
        </div>
      </aside>

      <div className="min-w-0">
        <div className="lg:hidden">{controls('scroll')}</div>
        <CategoryNav variant="bar" className="mt-5 lg:hidden" categories={visible} activeId={activeId} />

        {/* min-h: filtrelerken sayfa kısalıp arama kutusu ekrandan kaçmasın */}
        <div className="mt-6 flex min-h-[100dvh] flex-col gap-6 lg:mt-0">
          {visible.length === 0 && <EmptyState onReset={reset} />}
          {visible.map((category) => {
            const Section = category.layout === 'feature' ? FeatureSection : MenuSection;
            return <Section key={category.id} category={category} number={numberOf(category.id)} onOpenItem={onOpenItem} />;
          })}
        </div>
      </div>
    </div>
  );
};
