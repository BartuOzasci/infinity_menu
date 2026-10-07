import { useTray } from '../../context/TrayContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { getItemPriceLabel } from '../../utils/price';
import { AddButton } from '../common/AddButton';
import { TagIcons } from '../common/TagIcons';

/**
 * Menü satırı: isim ····· fiyat  [+]
 * Satıra dokunmak detay penceresini açar. Seçenekli (Tek/Duble) ürünlerde "+" da pencereyi açar.
 */
export const MenuItem = ({ item, onOpen, tone = 'light' }) => {
  const { t, tx } = useLanguage();
  const { add, qtyOf } = useTray();

  const name = tx(item.name);
  const detail = item.variants?.length ? item.variants.map((v) => tx(v.label)).join(' / ') : tx(item.detail);
  const hasOptions = Boolean(item.variants?.length);
  const dark = tone === 'dark';

  return (
    <li className="flex items-center gap-3 py-2.5">
      <button
        type="button"
        onClick={() => onOpen(item.id)}
        aria-label={t('item.details', name)}
        className={`group min-w-0 flex-1 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-offset-4 ${
          dark ? 'focus-visible:outline-ink' : 'focus-visible:outline-brand-bright'
        }`}
      >
        <span className="flex items-end">
          <span className={`font-bold leading-snug transition-colors ${dark ? 'text-ink' : 'text-chalk group-hover:text-brand-bright'}`}>
            {name}
          </span>
          <span className={`leader ${dark ? '[--leader-color:rgb(10_12_10/0.45)]' : ''}`} aria-hidden="true" />
          <span className={`font-display text-lg leading-none tracking-wide whitespace-nowrap ${dark ? 'text-ink' : 'text-brand-bright'}`}>
            {getItemPriceLabel(item)}
          </span>
        </span>
        {(detail || item.desc || item.tags?.length > 0) && (
          <span className={`mt-1 flex items-center gap-2 text-[0.82rem] leading-snug ${dark ? 'text-ink/75' : 'text-mist'}`}>
            {detail && (
              <span
                className={`shrink-0 rounded-md border px-1.5 py-px text-[0.7rem] font-bold ${
                  dark ? 'border-ink/30 text-ink' : 'border-forest-700 bg-forest-900/60 text-chalk'
                }`}
              >
                {detail}
              </span>
            )}
            <TagIcons tags={item.tags} />
            {item.desc && <span className="line-clamp-1">{tx(item.desc)}</span>}
          </span>
        )}
      </button>

      <AddButton
        tone={tone}
        qty={qtyOf(item.id)}
        label={hasOptions ? t('item.options') : t('item.add')}
        onClick={() => (hasOptions ? onOpen(item.id) : add(item.id))}
      />
    </li>
  );
};
