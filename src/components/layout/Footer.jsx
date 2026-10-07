import { brand } from '../../data/brand';
import { useLanguage } from '../../i18n/LanguageContext';
import { BrandMark } from '../common/BrandMark';

export const Footer = () => {
  const { tx } = useLanguage();

  return (
    <footer className="relative mt-20 border-t border-forest-800 bg-night/80 pb-32 pt-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 text-center sm:px-6">
        <p className="flex max-w-xl items-start gap-3 rounded-2xl border border-forest-700 bg-forest-950 px-5 py-4 text-left text-sm font-semibold text-brand-bright">
          <i className="bi bi-info-circle-fill mt-0.5 text-base" aria-hidden="true" />
          {tx(brand.footerNote)}
        </p>

        <BrandMark size="lg" />

        <p className="font-display text-lg uppercase tracking-[0.5em] text-brand">{tx(brand.slogan)}</p>

        <p className="text-xs text-moss">© {new Date().getFullYear()} {brand.fullName}</p>
      </div>
    </footer>
  );
};
