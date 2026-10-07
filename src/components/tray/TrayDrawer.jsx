import Offcanvas from 'react-bootstrap/Offcanvas';
import { useTray } from '../../context/TrayContext';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { useLanguage } from '../../i18n/LanguageContext';
import { formatPrice, formatRange, toRange } from '../../utils/price';

const lineTotal = ({ price, qty }) => {
  const { min, max } = toRange(price);
  return formatRange({ min: min * qty, max: max * qty });
};

const unitPrice = (price) => (Array.isArray(price) ? formatRange(toRange(price)) : formatPrice(price));

const Stepper = ({ entry }) => {
  const { increment, decrement } = useTray();
  const { t } = useLanguage();
  const button =
    'grid size-8 place-items-center rounded-full text-chalk transition-colors hover:bg-forest-700 focus-visible:outline-2 focus-visible:outline-brand-bright';

  return (
    <div className="flex items-center rounded-full border border-forest-700 bg-forest-950">
      <button type="button" className={button} onClick={() => decrement(entry.key)} aria-label={t('tray.decrease')}>
        <i className={`bi ${entry.qty === 1 ? 'bi-trash3 text-sm' : 'bi-dash-lg'}`} aria-hidden="true" />
      </button>
      <span className="w-6 text-center text-sm font-extrabold tabular-nums" aria-live="polite">
        {entry.qty}
      </span>
      <button type="button" className={button} onClick={() => increment(entry.key)} aria-label={t('tray.increase')}>
        <i className="bi bi-plus-lg" aria-hidden="true" />
      </button>
    </div>
  );
};

/** "Seçimlerim" çekmecesi (Bootstrap Offcanvas): mobilde alttan, masaüstünde sağdan açılır. */
export const TrayDrawer = () => {
  const { entries, count, total, isOpen, close, clear } = useTray();
  const { t, tx } = useLanguage();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const estimated = total.min !== total.max;

  return (
    <Offcanvas show={isOpen} onHide={close} placement={isDesktop ? 'end' : 'bottom'} aria-labelledby="tray-title">
      <div className="flex items-center justify-between border-b border-forest-800 px-5 py-4">
        <div>
          <h2 id="tray-title" className="font-display text-3xl uppercase leading-none tracking-wide text-chalk">
            {t('tray.title')}
          </h2>
          <p className="mt-1 text-xs font-semibold text-mist">{t('tray.count', count)}</p>
        </div>
        <button
          type="button"
          onClick={close}
          aria-label={t('modal.close')}
          className="grid size-9 place-items-center rounded-full border border-forest-700 text-chalk transition-colors hover:border-brand hover:text-brand-bright"
        >
          <i className="bi bi-x-lg" aria-hidden="true" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-2">
        {entries.length === 0 ? (
          <div className="flex h-full min-h-40 flex-col items-center justify-center gap-3 text-center">
            <i className="bi bi-bag text-4xl text-forest-600" aria-hidden="true" />
            <p className="max-w-60 text-sm text-mist">{t('tray.empty')}</p>
          </div>
        ) : (
          <ul className="divide-y divide-forest-800">
            {entries.map((entry) => (
              <li key={entry.key} className="flex items-center gap-3 py-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-chalk">
                    {tx(entry.item.name)}
                    {entry.option && <span className="ml-1.5 font-semibold italic text-moss">{tx(entry.option.label)}</span>}
                    {!entry.option && entry.item.detail && (
                      <span className="ml-1.5 font-semibold italic text-moss">{tx(entry.item.detail)}</span>
                    )}
                  </p>
                  <p className="text-xs text-mist">{unitPrice(entry.price)}</p>
                </div>
                <Stepper entry={entry} />
                <span className="min-w-16 shrink-0 text-right font-display text-lg leading-none tracking-wide whitespace-nowrap text-brand-bright">
                  {lineTotal(entry)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {entries.length > 0 && (
        <div className="border-t border-forest-800 bg-forest-950/80 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="flex items-end justify-between">
            <span className="text-sm font-bold text-mist">{estimated ? t('tray.estimated') : t('tray.total')}</span>
            <span className="font-display text-3xl leading-none tracking-wide text-brand-bright">{formatRange(total)}</span>
          </div>
          <p className="mt-3 flex items-start gap-2 rounded-xl bg-brand/10 px-3 py-2 text-xs font-semibold text-brand-bright">
            <i className="bi bi-shop" aria-hidden="true" />
            {t('tray.hint')}
          </p>
          <button
            type="button"
            onClick={clear}
            className="mt-3 w-full rounded-full border border-forest-700 py-2 text-xs font-bold text-mist transition-colors hover:border-red-400/60 hover:text-red-300"
          >
            <i className="bi bi-trash3 mr-1.5" aria-hidden="true" />
            {t('tray.clear')}
          </button>
        </div>
      )}
    </Offcanvas>
  );
};
