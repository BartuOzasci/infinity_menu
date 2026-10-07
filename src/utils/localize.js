/**
 * Veri alanını aktif dile çevirir.
 * 'Espresso'                         → 'Espresso' (her iki dilde aynı)
 * { tr: 'Türk Kahvesi', en: '...' } → seçili dile göre
 */
export const localize = (value, lang) => {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  return value[lang] ?? value.tr ?? value.en ?? '';
};
