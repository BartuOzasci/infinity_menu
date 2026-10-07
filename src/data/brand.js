/**
 * Marka bilgileri — logo, isim, slogan ve para birimi tek yerden yönetilir.
 * Çok dilli alanlar { tr, en } şeklinde, tek dilli (sabit) alanlar düz string olarak yazılır.
 */
export const brand = {
  name: 'Infinity',
  nameAccent: 'Gym',
  barName: 'Vitamin Stop',
  fullName: 'Infinity Gym – Vitamin Stop',
  logo: '/logo.webp',
  currency: '₺',
  slogan: { tr: '#HEPDAHAFAZLASI', en: '#ALWAYSMORE' },
  eyebrow: 'Infinity Gym – Vitamin Stop',
  tagline: {
    tr: 'Antrenmandan önce enerji, sonra toparlanma. Hepsi tek barda.',
    en: 'Energy before training, recovery after. All at one bar.',
  },
  marquee: {
    tr: ['Enerji', 'Güç', 'Toparlanma', 'Odak', 'Protein', 'Hep Daha Fazlası'],
    en: ['Energy', 'Power', 'Recovery', 'Focus', 'Protein', 'Always More'],
  },
  footerNote: {
    tr: 'Standart menümüz dışındaki alternatif ürünlerimiz için lütfen bilgi isteyiniz.',
    en: 'Please ask our staff about alternative products not listed on our standard menu.',
  },
};
