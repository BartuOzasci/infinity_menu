import { useLanguage } from '../../i18n/LanguageContext';
import { CategoryArt } from '../illustrations/CategoryArt';
import { MenuItem } from './MenuItem';
import { sectionId } from './sectionId';

/** Vurgulu yeşil kart (Havlu & Shaker). Ürünler `item.group` alanına göre alt başlıklara ayrılır. */
export const FeatureSection = ({ category, number, onOpenItem }) => {
  const { tx, langOf } = useLanguage();
  const id = sectionId(category.id);

  const groups = Object.entries(category.groups ?? {})
    .map(([key, group]) => ({ key, ...group, items: category.items.filter((item) => item.group === key) }))
    .filter((group) => group.items.length > 0);

  return (
    <section
      id={id}
      data-section
      aria-labelledby={`${id}-title`}
      className="relative overflow-hidden rounded-[2rem] bg-brand p-5 text-ink shadow-[0_20px_80px_-30px_var(--color-brand)] sm:p-8"
    >
      {/* yarım ton nokta deseni */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.13] [background-image:radial-gradient(var(--color-ink)_1.2px,transparent_1.3px)] [background-size:14px_14px] [mask-image:linear-gradient(120deg,transparent_35%,black)]"
      />

      <h2 id={`${id}-title`} className="relative text-xs font-extrabold uppercase tracking-[0.3em] text-ink/70">
        {number} · {tx(category.title)}
      </h2>

      <div className="relative mt-5 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {groups.map(({ key, art, title, items }) => (
          <div key={key}>
            <div className="flex items-center gap-3">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl border-2 border-ink/80 bg-ink/5">
                <CategoryArt name={art} className="size-10" strokeWidth={2.2} />
              </span>
              <h3 lang={langOf(title)} className="font-display text-3xl uppercase leading-none tracking-wide">
                {tx(title)}
              </h3>
            </div>
            <ul className="mt-3">
              {items.map((item) => (
                <MenuItem key={item.id} item={item} onOpen={onOpenItem} tone="dark" />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};
