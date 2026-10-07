import { useLanguage } from '../../i18n/LanguageContext';
import { CategoryArt } from '../illustrations/CategoryArt';
import { MenuItem } from './MenuItem';
import { sectionId } from './sectionId';

/** Standart kategori kartı: numara + başlık + illüstrasyon, altında iki sütunlu ürün listesi. */
export const MenuSection = ({ category, number, onOpenItem }) => {
  const { t, tx, langOf } = useLanguage();
  const id = sectionId(category.id);

  return (
    <section
      id={id}
      data-section
      aria-labelledby={`${id}-title`}
      className="relative overflow-hidden rounded-[2rem] border border-forest-800 bg-gradient-to-br from-forest-950 via-night to-ink p-5 sm:p-8"
    >
      {/* dev arka plan numarası */}
      <span
        aria-hidden="true"
        className="text-stroke pointer-events-none absolute -right-2 -top-6 font-display text-[9rem] leading-none opacity-[0.12] select-none sm:text-[12rem]"
      >
        {number}
      </span>

      <header className="relative mb-4 flex items-center gap-4 sm:mb-6">
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-forest-700 bg-forest-900 text-brand-bright shadow-[inset_0_0_24px_-8px_var(--color-brand)] sm:size-16">
          <CategoryArt name={category.art} className="size-9 sm:size-10" />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-brand">
            {number} · {t('section.items', category.items.length)}
          </p>
          <h2 id={`${id}-title`} lang={langOf(category.title)} className="font-display text-3xl uppercase leading-tight tracking-wide text-chalk sm:text-4xl">
            {tx(category.title)}
          </h2>
          {category.subtitle && <p className="text-sm font-medium text-mist">{tx(category.subtitle)}</p>}
        </div>
      </header>

      <ul className="relative grid gap-x-10 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {category.items.map((item) => (
          <MenuItem key={item.id} item={item} onOpen={onOpenItem} />
        ))}
      </ul>
    </section>
  );
};
