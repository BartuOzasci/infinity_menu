import { categories } from '../data/menu';

/** id → { item, category } — seçim listesi ve detay penceresi için hızlı erişim. */
export const itemIndex = new Map(
  categories.flatMap((category) => category.items.map((item) => [item.id, { item, category }])),
);

export const totalItemCount = itemIndex.size;
