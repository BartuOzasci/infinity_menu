import { useTray } from '../../context/TrayContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatRange } from '../../utils/price';

/** Ekranın altında yüzen özet çubuğu — listede ürün varken görünür. */
export const TrayBar = () => {
  const { count, total, isOpen, open } = useTray();
  const { t } = useLanguage();
  const visible = count > 0 && !isOpen;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] transition-all duration-300 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'
      }`}
    >
      <button
        type="button"
        onClick={open}
        tabIndex={visible ? 0 : -1}
        aria-label={`${t('tray.open')}: ${t('tray.title')}, ${t('tray.count', count)}, ${formatRange(total)}`}
        className="mx-auto flex w-full max-w-md items-center gap-3 rounded-2xl border border-brand/40 bg-forest-900/90 p-2 pr-4 text-left shadow-[0_20px_60px_-15px_rgb(0_0_0/0.9),0_0_40px_-12px_var(--color-brand)] backdrop-blur-xl transition hover:border-brand focus-visible:outline-2 focus-visible:outline-brand-bright"
      >
        <span className="relative grid size-11 place-items-center rounded-xl bg-brand text-lg text-ink">
          <i className="bi bi-bag-check-fill" aria-hidden="true" />
          <span
            key={count}
            className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-chalk px-1 text-[0.7rem] font-extrabold text-ink tabular-nums"
          >
            {count}
          </span>
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-extrabold text-chalk">{t('tray.title')}</span>
          <span className="block text-xs font-semibold text-mist">{t('tray.count', count)}</span>
        </span>
        <span className="text-right">
          <span className="block font-display text-xl leading-none tracking-wide text-brand-bright">{formatRange(total)}</span>
          <span className="mt-1 flex items-center justify-end gap-1 text-[0.7rem] font-bold text-mist">
            {t('tray.open')} <i className="bi bi-chevron-up" aria-hidden="true" />
          </span>
        </span>
      </button>
    </div>
  );
};
