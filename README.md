# Infinity Gym – Vitamin Stop · Menu

Infinity Gym bünyesindeki Vitamin Stop bar için TR / EN dijital (QR) menü — React 19 + Vite, Tailwind CSS v4, Bootstrap 5 (react-bootstrap), Bootstrap Icons.

## Çalıştırma

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # dist/ klasörüne yayın sürümü
npm run preview    # build çıktısını yerelde dene
```

Telefondan aynı ağda denemek için: `npm run dev -- --host`

## Neyi nereden düzenlerim?

| Ne                                   | Dosya                                   |
| ------------------------------------ | --------------------------------------- |
| Ürünler, fiyatlar, açıklamalar       | `src/data/menu.js`                      |
| Etiketler ve Fuel Mode filtreleri    | `src/data/tags.js`                      |
| Logo, slogan, alt bilgi notu         | `src/data/brand.js`                     |
| Arayüz yazıları (TR / EN)            | `src/i18n/translations.js`              |
| Renkler, yazı tipleri, animasyonlar  | `src/styles/index.css` → `@theme`       |
| Kategori çizimleri (SVG)             | `src/components/illustrations/`         |

**Dil kuralı:** İsim her iki dilde aynıysa düz yazılır (`name: 'Protein Shake'`),
farklıysa `{ tr, en }` olarak yazılır (`name: { tr: 'Türk Kahvesi', en: 'Turkish Coffee' }`).

**Fiyat biçimleri:** `price: 120` · aralık `price: [150, 250]` · seçenekli `variants: [{ id, label, price }]`

## Klasör yapısı

```
src/
  data/          → tek kaynak: menü, etiketler, marka
  i18n/          → dil sağlayıcısı + arayüz metinleri
  context/       → "Seçimlerim" listesi (TrayContext)
  hooks/         → usePersistentState, useScrollSpy, useMediaQuery…
  utils/         → fiyat, arama/filtre, dil yardımcıları
  styles/        → Tailwind + Bootstrap katmanları, tema belirteçleri
  components/
    layout/      → Header, Footer
    hero/        → Hero, Marquee
    navigation/  → CategoryNav (mobil şerit / masaüstü yan menü)
    filters/     → SearchBar, FilterChips
    menu/        → MenuExplorer, MenuSection, FeatureSection, MenuItem, ItemDetailModal
    tray/        → TrayBar, TrayDrawer
    common/      → BrandMark, LanguageSwitch, AddButton, TagIcons
    illustrations/ → CategoryArt, InfinityLoop
```
