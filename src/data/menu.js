/**
 * ─────────────────────────────────────────────────────────────
 *  INFINITY GYM · MENÜ VERİSİ
 *  Fiyat, ürün, açıklama ve kategori değişiklikleri SADECE bu dosyadan yapılır.
 * ─────────────────────────────────────────────────────────────
 *
 *  Ürün alanları:
 *   id        → benzersiz anahtar (seçim listesi için kullanılır)
 *   name      → 'Espresso' (her iki dilde aynı)  veya  { tr: 'Türk Kahvesi', en: 'Turkish Coffee' }
 *   detail    → isim yanında küçük not, örn. { tr: 'Aromalı', en: 'Flavored' }      (opsiyonel)
 *   desc      → kısa açıklama { tr, en }                                         (opsiyonel)
 *   price     → 120  (sabit)  veya  [150, 250]  (aralık)
 *   variants  → [{ id, label, price }]  — Tek/Duble gibi seçenekli ürünler (price yerine)
 *   priceNote → aralıklı fiyatlar için açıklama { tr, en }                       (opsiyonel)
 *   art       → detay penceresindeki çizim (varsayılan: kategorinin çizimi)              (opsiyonel)
 *   tags      → data/tags.js içindeki anahtarlar: preTraining, postTraining, hot, cold, caffeine, fresh
 *
 *  Kategori alanları:
 *   art       → components/illustrations/CategoryArt.jsx içindeki çizim adı
 *   layout    → 'feature' olursa vurgulu yeşil kart olarak gösterilir
 *   groups    → feature kartındaki alt başlıklar { art, title } (item.group ile eşleşir)
 *   filterable→ false ise Fuel Mode filtrelerinden etkilenmez
 */

const VARIANT = {
  single: { tr: 'Tek', en: 'Single' },
  double: { tr: 'Duble', en: 'Double' },
};

const NOTE = {
  shake: { tr: 'Fiyat ölçü ve içeriğe göre değişir.', en: 'Price varies by serving and mix.' },
  variety: { tr: 'Fiyat çeşide göre değişir.', en: 'Price varies by variety.' },
};

const DESC = {
  freshJuice: { tr: 'Siparişinize özel, taze sıkılır.', en: 'Freshly squeezed to order.' },
  mineralWater: { tr: 'Doğal maden suyu.', en: 'Natural mineral water.' },
  springWater: { tr: 'Doğal kaynak suyu.', en: 'Natural spring water.' },
};

export const categories = [
  {
    id: 'coffees',
    art: 'coffee',
    title: { tr: 'Kahveler', en: 'Coffees' },
    subtitle: { tr: 'Sıcak ve buzlu kahve klasikleri', en: 'Hot & iced coffee classics' },
    items: [
      {
        id: 'turkish-coffee',
        name: { tr: 'Türk Kahvesi', en: 'Turkish Coffee' },
        desc: { tr: 'Bol köpüklü, geleneksel Türk kahvesi.', en: 'Traditional Turkish coffee with a rich foam.' },
        variants: [
          { id: 'single', label: VARIANT.single, price: 100 },
          { id: 'double', label: VARIANT.double, price: 150 },
        ],
        tags: ['hot', 'caffeine', 'preTraining'],
      },
      {
        id: 'espresso',
        name: 'Espresso',
        desc: { tr: 'Kısa, yoğun ve aromatik kahve shot’ı.', en: 'A short, intense and aromatic coffee shot.' },
        variants: [
          { id: 'single', label: VARIANT.single, price: 110 },
          { id: 'double', label: VARIANT.double, price: 160 },
        ],
        tags: ['hot', 'caffeine', 'preTraining'],
      },
      {
        id: 'filter-coffee',
        name: { tr: 'Filtre Kahve', en: 'Filter Coffee' },
        desc: { tr: 'Demleme yöntemiyle hazırlanan sade kahve.', en: 'Smooth, slow-brewed black coffee.' },
        price: 120,
        tags: ['hot', 'caffeine', 'preTraining'],
      },
      {
        id: 'americano',
        name: 'Americano',
        desc: { tr: 'Sıcak su ile uzatılmış espresso.', en: 'Espresso lengthened with hot water.' },
        price: 130,
        tags: ['hot', 'caffeine', 'preTraining'],
      },
      {
        id: 'caffe-latte',
        name: { tr: 'Caffè Latte', en: 'Coffee Latte' },
        desc: { tr: 'Espresso, bol buharlı süt ve ince süt köpüğü.', en: 'Espresso with plenty of steamed milk and light foam.' },
        price: 160,
        tags: ['hot', 'caffeine'],
      },
      {
        id: 'latte-macchiato',
        name: 'Latte Macchiato',
        desc: { tr: 'Sütün üzerine dökülen espressoyla katmanlı lezzet.', en: 'Steamed milk layered with a shot of espresso.' },
        price: 160,
        tags: ['hot', 'caffeine'],
      },
      {
        id: 'cappuccino',
        name: 'Cappuccino',
        desc: { tr: 'Espresso, buharlı süt ve yoğun süt köpüğü.', en: 'Espresso, steamed milk and a thick layer of foam.' },
        price: 160,
        tags: ['hot', 'caffeine'],
      },
      {
        id: 'macchiato',
        name: 'Macchiato',
        desc: { tr: 'Bir kaşık süt köpüğüyle tamamlanan espresso.', en: 'Espresso marked with a dollop of milk foam.' },
        price: 160,
        tags: ['hot', 'caffeine'],
      },
      {
        id: 'mocha',
        name: 'Mocha',
        desc: { tr: 'Espresso, çikolata ve buharlı süt.', en: 'Espresso, chocolate and steamed milk.' },
        price: 190,
        tags: ['hot', 'caffeine'],
      },
      {
        id: 'cortado',
        name: 'Cortado',
        desc: { tr: 'Eşit oranda espresso ve sıcak süt.', en: 'Espresso cut with an equal amount of warm milk.' },
        price: 160,
        tags: ['hot', 'caffeine'],
      },
      {
        id: 'flat-white',
        name: 'Flat White',
        desc: { tr: 'Yoğun espresso ve kadifemsi mikro köpüklü süt.', en: 'Rich espresso with velvety micro-foam milk.' },
        price: 175,
        tags: ['hot', 'caffeine'],
      },
      {
        id: 'salep',
        name: 'Salep',
        desc: { tr: 'Tarçınlı, sıcak ve kremamsı kış klasiği.', en: 'A hot, creamy Turkish winter classic with cinnamon.' },
        price: 190,
        tags: ['hot'],
      },
      {
        id: 'nescafe',
        name: 'Nescafe',
        desc: { tr: 'Klasik hazır kahve.', en: 'Classic instant coffee.' },
        price: 100,
        tags: ['hot', 'caffeine'],
      },
      {
        id: 'hot-chocolate',
        name: { tr: 'Sıcak Çikolata', en: 'Hot Chocolate' },
        desc: { tr: 'Sıcak sütle hazırlanan yoğun çikolata.', en: 'Rich chocolate made with hot milk.' },
        price: 190,
        tags: ['hot', 'caffeine'],
      },
      {
        id: 'chai-tea-latte',
        name: 'Chai Tea Latte',
        desc: { tr: 'Baharatlı siyah çay ve buharlı süt.', en: 'Spiced black tea with steamed milk.' },
        price: 190,
        tags: ['hot', 'caffeine'],
      },
      {
        id: 'iced-americano',
        art: 'icedCoffee',
        name: 'Iced Americano',
        desc: { tr: 'Buz üzerine espresso ve soğuk su.', en: 'Espresso and cold water over ice.' },
        price: 160,
        tags: ['cold', 'caffeine', 'preTraining'],
      },
      {
        id: 'iced-latte',
        art: 'icedCoffee',
        name: 'Iced Latte',
        desc: { tr: 'Buz, soğuk süt ve espresso.', en: 'Espresso and cold milk over ice.' },
        price: 160,
        tags: ['cold', 'caffeine'],
      },
      {
        id: 'iced-mocha',
        art: 'icedCoffee',
        name: 'Iced Mocha',
        desc: { tr: 'Buz, süt, çikolata ve espresso.', en: 'Espresso, chocolate and milk over ice.' },
        price: 160,
        tags: ['cold', 'caffeine'],
      },
      {
        id: 'frappe',
        art: 'icedCoffee',
        name: 'Frappe',
        desc: { tr: 'Buzla çırpılmış köpüklü soğuk kahve.', en: 'Frothy iced coffee blended with ice.' },
        price: 190,
        tags: ['cold', 'caffeine'],
      },
      {
        id: 'cold-chocolate',
        art: 'icedCoffee',
        name: { tr: 'Soğuk Çikolata', en: 'Cold Chocolate' },
        desc: { tr: 'Buzlu ve ferahlatıcı çikolatalı süt.', en: 'Chilled chocolate milk over ice.' },
        price: 190,
        tags: ['cold', 'caffeine'],
      },
      {
        id: 'extra-syrup',
        name: { tr: 'Ekstra Şurup', en: 'Extra Syrup' },
        desc: { tr: 'İçeceğinize aroma şurubu ekleyin.', en: 'Add a flavored syrup to any drink.' },
        price: 20,
        tags: [],
      },
    ],
  },

  {
    id: 'soft-drinks',
    art: 'soda',
    title: { tr: 'Soğuk İçecekler', en: 'Soft Drinks' },
    subtitle: { tr: 'Serin ve ferahlatıcı', en: 'Cool & refreshing' },
    items: [
      { id: 'coca-cola', name: 'Coca Cola', price: 100, tags: ['cold', 'caffeine'] },
      { id: 'coca-cola-zero', name: 'Coca Cola Zero', price: 100, tags: ['cold', 'caffeine'] },
      { id: 'fanta', name: 'Fanta', price: 100, tags: ['cold'] },
      { id: 'sprite', name: 'Sprite', price: 100, tags: ['cold'] },
      {
        id: 'fuse-tea',
        name: 'Fuse Tea',
        desc: { tr: 'Meyve aromalı soğuk çay.', en: 'Fruit-flavored iced tea.' },
        price: 100,
        tags: ['cold', 'caffeine'],
      },
      { id: 'kizilay-soda', name: 'Kızılay Soda', desc: DESC.mineralWater, price: 30, tags: ['cold', 'postTraining'] },
      { id: 'uludag-soda', name: 'Uludağ Soda', desc: DESC.mineralWater, price: 30, tags: ['cold', 'postTraining'] },
      {
        id: 'uludag-soda-flavored',
        name: 'Uludağ Soda',
        detail: { tr: 'Aromalı', en: 'Flavored' },
        desc: { tr: 'Meyve aromalı maden suyu.', en: 'Fruit-flavored mineral water.' },
        price: 40,
        tags: ['cold'],
      },
      {
        id: 'homemade-lemonade',
        name: { tr: 'Ev Yapımı Limonata', en: 'Homemade Lemonade' },
        desc: { tr: 'Taze limonlarla hazırlanır.', en: 'Made with fresh lemons.' },
        price: 190,
        tags: ['cold'],
      },
      {
        id: 'energy-drink',
        name: { tr: 'Enerji İçeceği', en: 'Energy Drink' },
        desc: { tr: 'Hızlı enerji desteği.', en: 'A quick energy boost.' },
        price: 100,
        tags: ['cold', 'caffeine', 'preTraining'],
      },
      {
        id: 'banana-milk',
        name: { tr: 'Muzlu Süt', en: 'Banana Milk' },
        desc: { tr: 'Muz ve sütün klasik buluşması.', en: 'The classic blend of banana and milk.' },
        price: 190,
        tags: ['cold', 'postTraining'],
      },
      {
        id: 'churchill',
        name: 'Churchill',
        desc: { tr: 'Maden suyu, taze limon suyu ve bir tutam tuz.', en: 'Mineral water, fresh lemon juice and a pinch of salt.' },
        price: 100,
        tags: ['cold', 'postTraining'],
      },
      {
        id: 'erikli-500',
        name: { tr: 'Erikli Su', en: 'Erikli Water' },
        detail: '500 ml',
        desc: DESC.springWater,
        price: 25,
        tags: ['cold'],
      },
      {
        id: 'erikli-1500',
        name: { tr: 'Erikli Su', en: 'Erikli Water' },
        detail: { tr: '1,5 L', en: '1.5 L' },
        desc: DESC.springWater,
        price: 35,
        tags: ['cold'],
      },
      {
        id: 'smoothie',
        name: 'Smoothie',
        desc: { tr: 'Meyvelerle hazırlanan yoğun kıvamlı içecek.', en: 'A thick, blended fruit drink.' },
        price: 190,
        tags: ['cold', 'postTraining'],
      },
      {
        id: 'frozen',
        name: 'Frozen',
        desc: { tr: 'Buzla blend edilmiş meyveli soğuk içecek.', en: 'A fruity drink blended with ice.' },
        price: 190,
        tags: ['cold'],
      },
    ],
  },

  {
    id: 'fresh-juices',
    art: 'juice',
    title: { tr: 'Taze Meyve Suları', en: 'Fresh Fruit Juices' },
    subtitle: { tr: 'Siparişe özel taze sıkım', en: 'Squeezed fresh to order' },
    items: [
      { id: 'orange-juice', name: { tr: 'Taze Portakal Suyu', en: 'Fresh Orange Juice' }, desc: DESC.freshJuice, price: 220, tags: ['cold', 'fresh'] },
      { id: 'grapefruit-juice', name: { tr: 'Taze Greyfurt Suyu', en: 'Fresh Grapefruit Juice' }, desc: DESC.freshJuice, price: 220, tags: ['cold', 'fresh'] },
      { id: 'pomegranate-juice', name: { tr: 'Taze Nar Suyu', en: 'Fresh Pomegranate Juice' }, desc: DESC.freshJuice, price: 220, tags: ['cold', 'fresh'] },
      { id: 'apple-juice', name: { tr: 'Taze Elma Suyu', en: 'Fresh Apple Juice' }, desc: DESC.freshJuice, price: 220, tags: ['cold', 'fresh'] },
      { id: 'carrot-juice', name: { tr: 'Taze Havuç Suyu', en: 'Fresh Carrot Juice' }, desc: DESC.freshJuice, price: 220, tags: ['cold', 'fresh'] },
      {
        id: 'mixed-juice',
        name: { tr: 'Karışık Meyve Suyu', en: 'Mixed Fruit Juice' },
        desc: { tr: 'Farklı meyvelerin taze sıkım karışımı.', en: 'A fresh-squeezed blend of several fruits.' },
        price: 260,
        tags: ['cold', 'fresh'],
      },
    ],
  },

  {
    id: 'teas',
    art: 'tea',
    title: { tr: 'Çaylar', en: 'Teas' },
    subtitle: { tr: 'Demleme ve bitki çayları', en: 'Brewed & herbal teas' },
    items: [
      {
        id: 'turkish-tea',
        name: { tr: 'Çay', en: 'Turkish Tea' },
        desc: { tr: 'İnce belli bardakta taze demlenmiş çay.', en: 'Freshly brewed black tea in a tulip glass.' },
        price: 50,
        tags: ['hot', 'caffeine'],
      },
      {
        id: 'green-tea',
        name: { tr: 'Yeşil Çay', en: 'Green Tea' },
        desc: { tr: 'Hafif ve ferahlatıcı.', en: 'Light and refreshing.' },
        price: 120,
        tags: ['hot', 'caffeine'],
      },
      {
        id: 'sage-tea',
        name: { tr: 'Adaçayı', en: 'Sage Tea' },
        desc: { tr: 'Aromatik adaçayı yapraklarıyla.', en: 'Brewed with aromatic sage leaves.' },
        price: 120,
        tags: ['hot'],
      },
      {
        id: 'chamomile-tea',
        name: { tr: 'Papatya Çayı', en: 'Chamomile Tea' },
        desc: { tr: 'Yumuşak içimli papatya demlemesi.', en: 'A soft, soothing chamomile infusion.' },
        price: 120,
        tags: ['hot'],
      },
      {
        id: 'rosehip-tea',
        name: { tr: 'Kuşburnu Çayı', en: 'Rosehip Tea' },
        desc: { tr: 'Mayhoş kuşburnu demlemesi.', en: 'A tangy rosehip infusion.' },
        price: 120,
        tags: ['hot'],
      },
      {
        id: 'linden-tea',
        name: { tr: 'Ihlamur', en: 'Linden Tea' },
        desc: { tr: 'Ihlamur çiçeklerinden hafif demleme.', en: 'A gentle infusion of linden blossoms.' },
        price: 120,
        tags: ['hot'],
      },
      {
        id: 'winter-tea',
        name: { tr: 'Kış Çayı', en: 'Winter Tea' },
        desc: { tr: 'Baharatlı ve meyveli kış harmanı.', en: 'A spiced, fruity winter blend.' },
        price: 130,
        tags: ['hot'],
      },
      {
        id: 'hibiscus-tea',
        name: { tr: 'Hibiskus Çayı', en: 'Hibiscus Tea' },
        desc: { tr: 'Ekşimsi, canlı kırmızı demleme.', en: 'A tart, ruby-red infusion.' },
        price: 130,
        tags: ['hot'],
      },
    ],
  },

  {
    id: 'supplements',
    art: 'supplement',
    title: 'Supplement',
    subtitle: { tr: 'Performans ve toparlanma', en: 'Performance & recovery' },
    items: [
      {
        id: 'protein-shake',
        name: 'Protein Shake',
        desc: { tr: 'Antrenman sonrası protein desteği.', en: 'Post-workout protein support.' },
        price: [150, 250],
        priceNote: NOTE.shake,
        tags: ['cold', 'postTraining'],
      },
      {
        id: 'gainer-shake',
        name: 'Gainer Shake',
        desc: { tr: 'Kilo ve kas kütlesi hedefleri için yüksek kalorili shake.', en: 'High-calorie shake for mass-gain goals.' },
        price: [100, 200],
        priceNote: NOTE.shake,
        tags: ['cold', 'postTraining'],
      },
      {
        id: 'creatine',
        name: 'Creatine',
        desc: { tr: 'Güç ve performans için tek servis.', en: 'A single serving for strength and power.' },
        price: 100,
        tags: ['postTraining'],
      },
      {
        id: 'bcaa',
        name: 'BCAA',
        desc: { tr: 'Dallı zincirli amino asitler, tek servis.', en: 'Branched-chain amino acids, single serving.' },
        price: 100,
        tags: ['postTraining'],
      },
      {
        id: 'glutamine',
        name: 'Glutamine',
        desc: { tr: 'Toparlanma odaklı tek servis.', en: 'A recovery-focused single serving.' },
        price: 100,
        tags: ['postTraining'],
      },
      {
        id: 'pre-workout',
        name: 'Pre-Workout',
        desc: { tr: 'Antrenman öncesi enerji ve odak.', en: 'Energy and focus before you train.' },
        price: 100,
        tags: ['preTraining'],
      },
      {
        id: 'l-carnitine-shot',
        name: 'L-Carnitine Shot',
        desc: { tr: 'Antrenman öncesi tek shot.', en: 'A single shot before your session.' },
        price: 100,
        tags: ['preTraining'],
      },
      {
        id: 'protein-bar',
        art: 'proteinBar',
        name: 'Protein Bar',
        desc: { tr: 'Pratik protein atıştırmalığı.', en: 'An on-the-go protein snack.' },
        price: [80, 200],
        priceNote: NOTE.variety,
        tags: ['postTraining'],
      },
    ],
  },

  {
    id: 'gear',
    art: 'towel',
    layout: 'feature',
    filterable: false,
    title: { tr: 'Havlu & Shaker', en: 'Towel & Shaker' },
    subtitle: { tr: 'Unuttun mu? Dert değil.', en: 'Forgot yours? No problem.' },
    groups: {
      towel: { art: 'towel', title: { tr: 'Havlu mu lazım?', en: 'Need a towel?' } },
      shaker: { art: 'shaker', title: { tr: 'Shaker mı lazım?', en: 'Need a shaker?' } },
    },
    items: [
      {
        id: 'disposable-towel',
        group: 'towel',
        name: { tr: 'Tek Kullanımlık Havlu', en: 'Disposable Towel' },
        desc: { tr: 'Hijyenik, tek kullanımlık.', en: 'Hygienic, single use.' },
        price: 40,
        tags: [],
      },
      {
        id: 'towel',
        group: 'towel',
        name: { tr: 'Havlu', en: 'Towel' },
        desc: { tr: 'Senin olsun, tekrar tekrar kullan.', en: 'Yours to keep and reuse.' },
        price: 200,
        tags: [],
      },
      {
        id: 'shaker',
        group: 'shaker',
        name: 'Shaker',
        desc: { tr: 'Supplement’lerini her yerde karıştır.', en: 'Mix your supplements anywhere.' },
        price: 100,
        tags: [],
      },
    ],
  },
];
