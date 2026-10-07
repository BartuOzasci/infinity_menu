import { brand } from '../../data/brand';
import { useLanguage } from '../../i18n/LanguageContext';

const REPEAT = 3;

/** Eğik yeşil şerit — spor salonu bandı. İçerik iki kez basılır, -%50 kaydırılarak kesintisiz döner. */
export const Marquee = () => {
  const { tx } = useLanguage();
  const words = Array.from({ length: REPEAT }, () => tx(brand.marquee)).flat();

  const strip = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((word, i) => (
        <li key={i} className="flex items-center">
          <span className="px-5 font-display text-2xl uppercase tracking-wide text-ink sm:text-3xl">{word}</span>
          <i className="bi bi-infinity text-2xl text-ink/70" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="overflow-hidden py-6" aria-label={tx(brand.slogan)}>
      <div className="-mx-4 -rotate-2 border-y-2 border-ink bg-brand py-2.5 shadow-[0_12px_50px_-12px_var(--color-brand)]">
        <div className="flex w-max animate-marquee">
          {strip(false)}
          {strip(true)}
        </div>
      </div>
    </div>
  );
};
