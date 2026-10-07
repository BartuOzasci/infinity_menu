import { useRef } from 'react';
import Modal from 'react-bootstrap/Modal';
import { useTray } from '../../context/TrayContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { itemIndex } from '../../utils/menuIndex';
import { formatPrice, formatRange, getPriceOptions, isRange, toRange } from '../../utils/price';
import { TagIcons } from '../common/TagIcons';
import { CategoryArt } from '../illustrations/CategoryArt';

/** Ürün detay penceresi (Bootstrap Modal). Mobilde alttan açılan kart gibi davranır. */
export const ItemDetailModal = ({ itemId, onClose }) => {
  const { lang, t, tx, langOf } = useLanguage();
  const { add, entries } = useTray();

  // Kapanış animasyonu sırasında içerik kaybolmasın diye son ürünü hatırla
  const current = itemId ? itemIndex.get(itemId) : null;
  const lastRef = useRef(null);
  if (current) lastRef.current = current;
  const { item, category } = current ?? lastRef.current ?? {};

  const qtyOf = (optionId) => entries.find((e) => e.key === `${item.id}:${optionId}`)?.qty ?? 0;
  const dark = category?.layout === 'feature';

  return (
    <Modal
      show={Boolean(current)}
      onHide={onClose}
      centered
      aria-labelledby="item-modal-title"
      dialogClassName="item-sheet"
      contentClassName="overflow-hidden"
    >
      {item && (
        <>
          <div
            className={`relative flex h-36 items-center justify-center overflow-hidden ${
              dark ? 'bg-brand text-ink' : 'bg-gradient-to-br from-forest-800 via-forest-950 to-night text-brand-bright'
            }`}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-20 [background-image:radial-gradient(currentColor_1px,transparent_1.2px)] [background-size:12px_12px]"
            />
            <CategoryArt name={item.art ?? category.art} className="relative size-24 drop-shadow-[0_0_24px_var(--color-brand)]" strokeWidth={1.8} />
            <button
              type="button"
              onClick={onClose}
              aria-label={t('modal.close')}
              className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-ink/60 text-chalk backdrop-blur transition-colors hover:bg-ink"
            >
              <i className="bi bi-x-lg" aria-hidden="true" />
            </button>
          </div>

          <div className="p-6 sm:p-7">
            <p lang={langOf(category.title)} className="text-xs font-extrabold uppercase tracking-[0.3em] text-brand">
              {tx(category.title)}
            </p>
            <h2
              id="item-modal-title"
              lang={langOf(item.name)}
              className="mt-1 font-display text-4xl uppercase leading-none tracking-wide text-chalk"
            >
              {tx(item.name)}
              {item.detail && <span className="ml-2 align-middle font-sans text-base font-semibold normal-case italic text-moss">{tx(item.detail)}</span>}
            </h2>
            {item.desc && <p className="mt-3 text-[0.95rem] text-mist">{tx(item.desc)}</p>}

            {item.tags?.length > 0 && (
              <div className="mt-5">
                <p className="sr-only">{t('item.highlights')}</p>
                <TagIcons tags={item.tags} variant="pills" />
              </div>
            )}

            <ul className="mt-6 divide-y divide-forest-800 overflow-hidden rounded-2xl border border-forest-800 bg-forest-950/70">
              {getPriceOptions(item, lang).map((option) => {
                const range = isRange(option.price);
                const qty = qtyOf(option.id);
                return (
                  <li key={option.id} className="flex items-center gap-3 px-4 py-3">
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-2 text-sm font-bold text-chalk">
                        {option.label ?? (range ? t('item.priceRange') : tx(item.name))}
                        {qty > 0 && (
                          <span className="rounded-full bg-brand/15 px-2 py-0.5 text-[0.7rem] font-extrabold text-brand-bright">
                            ×{qty}
                          </span>
                        )}
                      </p>
                      {range && item.priceNote && <p className="mt-0.5 text-xs text-moss">{tx(item.priceNote)}</p>}
                    </div>
                    <span className="font-display text-2xl leading-none tracking-wide whitespace-nowrap text-brand-bright">
                      {range ? formatRange(toRange(option.price)) : formatPrice(option.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => add(item.id, option.id)}
                      className="flex items-center gap-1 rounded-full bg-brand px-3.5 py-2 text-xs font-extrabold text-ink transition hover:bg-brand-bright active:scale-95"
                    >
                      <i className="bi bi-plus-lg" aria-hidden="true" />
                      {t('item.addShort')}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </>
      )}
    </Modal>
  );
};
