import { FILTERS, DEFAULT_FILTER } from '../data/tags';
import { localize } from './localize';

/** Türkçe karakter ve büyük/küçük harf duyarsız karşılaştırma için metni sadeleştirir. */
export const normalize = (text = '') =>
  text
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

/** Bir değerin (string veya {tr,en}) tüm dil karşılıklarını tek metinde toplar. */
const allLanguages = (value) => (value && typeof value === 'object' ? Object.values(value).join(' ') : (value ?? ''));

const itemHaystack = (item, lang) =>
  normalize([allLanguages(item.name), allLanguages(item.detail), localize(item.desc, lang)].join(' '));

const findFilter = (filterId) => FILTERS.find((f) => f.id === filterId) ?? FILTERS.find((f) => f.id === DEFAULT_FILTER);

/**
 * Arama + Fuel Mode filtresine göre görünür kategorileri döndürür.
 * Kategori adıyla eşleşen aramalar o kategorinin tamamını getirir ("kahve" → tüm kahveler).
 */
export const filterMenu = (categories, { query = '', filterId = DEFAULT_FILTER, lang }) => {
  const terms = normalize(query).split(' ').filter(Boolean);
  const filter = findFilter(filterId);
  const filterActive = filter.id !== DEFAULT_FILTER;

  return categories
    .map((category) => {
      if (filterActive && category.filterable === false) return { ...category, items: [] };

      const categoryText = normalize(allLanguages(category.title));
      const items = category.items.filter((item) => {
        if (filterActive && !filter.match(item)) return false;
        if (!terms.length) return true;
        const haystack = `${categoryText} ${itemHaystack(item, lang)}`;
        return terms.every((term) => haystack.includes(term));
      });

      return { ...category, items };
    })
    .filter((category) => category.items.length > 0);
};

export const countItems = (categories) => categories.reduce((sum, c) => sum + c.items.length, 0);
