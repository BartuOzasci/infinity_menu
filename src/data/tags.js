/**
 * Ürün etiketleri ve "Fuel Mode" filtreleri.
 * Bir ürüne etiket eklemek için menu.js içindeki `tags` dizisine aşağıdaki anahtarlardan birini yazmanız yeterli.
 * `icon` alanları Bootstrap Icons sınıf adlarıdır (https://icons.getbootstrap.com).
 */
export const TAGS = {
  preTraining: {
    icon: 'bi-lightning-charge-fill',
    label: { tr: 'Antrenman Öncesi', en: 'Before Training' },
    inline: true,
  },
  postTraining: {
    icon: 'bi-battery-charging',
    label: { tr: 'Antrenman Sonrası', en: 'After Training' },
    inline: true,
  },
  hot: {
    icon: 'bi-fire',
    label: { tr: 'Sıcak', en: 'Hot' },
  },
  cold: {
    icon: 'bi-snow',
    label: { tr: 'Soğuk', en: 'Cold' },
  },
  caffeine: {
    icon: 'bi-cup-hot',
    label: { tr: 'Kafein İçerir', en: 'Contains Caffeine' },
  },
  fresh: {
    icon: 'bi-flower1',
    label: { tr: 'Taze Sıkım', en: 'Freshly Squeezed' },
  },
};

const hasTag = (item, tag) => item.tags?.includes(tag) ?? false;
const isDrink = (item) => hasTag(item, 'hot') || hasTag(item, 'cold');

/** Filtre çipleri — `match` fonksiyonu ürünün filtreye uyup uymadığını belirler. */
export const FILTERS = [
  { id: 'all', icon: 'bi-grid-3x3-gap-fill', label: { tr: 'Tümü', en: 'All' }, match: () => true },
  { id: 'preTraining', icon: TAGS.preTraining.icon, label: TAGS.preTraining.label, match: (item) => hasTag(item, 'preTraining') },
  { id: 'postTraining', icon: TAGS.postTraining.icon, label: TAGS.postTraining.label, match: (item) => hasTag(item, 'postTraining') },
  { id: 'hot', icon: TAGS.hot.icon, label: TAGS.hot.label, match: (item) => hasTag(item, 'hot') },
  { id: 'cold', icon: TAGS.cold.icon, label: TAGS.cold.label, match: (item) => hasTag(item, 'cold') },
  {
    id: 'decaf',
    icon: 'bi-moon-stars-fill',
    label: { tr: 'Kafeinsiz', en: 'Caffeine-free' },
    match: (item) => isDrink(item) && !hasTag(item, 'caffeine'),
  },
];

export const DEFAULT_FILTER = 'all';
