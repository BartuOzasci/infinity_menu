import { brand } from '../data/brand';
import { localize } from './localize';

const numberFormat = new Intl.NumberFormat('tr-TR');

/** 150 → "150₺" */
export const formatPrice = (amount) => `${numberFormat.format(amount)}${brand.currency}`;

/** { min, max } → "150 – 250₺"  /  eşitse "150₺" */
export const formatRange = ({ min, max }) =>
  min === max ? formatPrice(min) : `${numberFormat.format(min)} – ${formatPrice(max)}`;

export const isRange = (price) => Array.isArray(price);

/** Her fiyat biçimini { min, max } aralığına çevirir. */
export const toRange = (price) => (isRange(price) ? { min: price[0], max: price[1] } : { min: price, max: price });

/**
 * Ürünün seçilebilir fiyat seçenekleri.
 * Varyantsız ürünlerde tek bir 'base' seçenek döner.
 */
export const getPriceOptions = (item, lang) =>
  item.variants?.length
    ? item.variants.map(({ id, label, price }) => ({ id, label: localize(label, lang), price }))
    : [{ id: 'base', label: null, price: item.price }];

/** Menü satırında gösterilecek fiyat metni. */
export const getItemPriceLabel = (item) => {
  if (item.variants?.length) return item.variants.map((v) => numberFormat.format(v.price)).join(' / ') + brand.currency;
  return isRange(item.price) ? formatRange(toRange(item.price)) : formatPrice(item.price);
};

/** Seçim listesindeki satırların toplamı → { min, max } */
export const sumEntries = (entries) =>
  entries.reduce(
    (total, { price, qty }) => {
      const { min, max } = toRange(price);
      return { min: total.min + min * qty, max: total.max + max * qty };
    },
    { min: 0, max: 0 },
  );
