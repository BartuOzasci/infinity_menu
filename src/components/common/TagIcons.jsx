import { TAGS } from '../../data/tags';
import { useLanguage } from '../../i18n/LanguageContext';

/**
 * Ürün etiketleri.
 *  variant="inline" → menü satırında sadece öne çıkan (inline: true) etiketlerin ikonları
 *  variant="pills"  → detay penceresinde tüm etiketler, ikon + yazı
 */
export const TagIcons = ({ tags = [], variant = 'inline' }) => {
  const { tx } = useLanguage();
  const list = tags.map((id) => ({ id, ...TAGS[id] })).filter((tag) => tag.icon);

  if (variant === 'pills') {
    return (
      <ul className="flex flex-wrap gap-2">
        {list.map(({ id, icon, label }) => (
          <li
            key={id}
            className="flex items-center gap-1.5 rounded-full border border-forest-700 bg-forest-900/60 px-3 py-1 text-xs font-bold text-chalk"
          >
            <i className={`bi ${icon} text-brand-bright`} aria-hidden="true" />
            {tx(label)}
          </li>
        ))}
      </ul>
    );
  }

  const inline = list.filter((tag) => tag.inline);
  if (!inline.length) return null;

  return (
    <span className="inline-flex shrink-0 items-center gap-1.5">
      {inline.map(({ id, icon, label }) => (
        <i key={id} className={`bi ${icon} text-[0.8rem] text-brand`} title={tx(label)} aria-label={tx(label)} role="img" />
      ))}
    </span>
  );
};
