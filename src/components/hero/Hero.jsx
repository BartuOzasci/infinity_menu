import { brand } from '../../data/brand';
import { useLanguage } from '../../i18n/LanguageContext';
import { InfinityLoop } from '../illustrations/InfinityLoop';

export const Hero = ({ categoryCount, itemCount, menuAnchor }) => {
  const { t, tx, langOf } = useLanguage();
  const title = t('hero.title');

  return (
    <section id="top" className="relative isolate overflow-hidden px-4 pb-10 pt-6 text-center sm:pb-20 sm:pt-14">
      {/* zemin ızgarası — spor salonu kauçuk zemin hissi */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.09] [background-image:linear-gradient(var(--color-brand)_1px,transparent_1px),linear-gradient(90deg,var(--color-brand)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]"
      />

      <div className="mx-auto max-w-4xl">
        <div className="relative mx-auto w-fit animate-rise">
          <span aria-hidden="true" className="absolute inset-0 -z-10 rounded-[1.75rem] bg-brand opacity-30 blur-2xl" />
          <img
            src={brand.logo}
            alt={brand.fullName}
            width="112"
            height="112"
            className="size-20 rounded-[1.5rem] ring-1 ring-forest-600 sm:size-28 sm:rounded-[1.75rem]"
          />
        </div>

        <p
          lang={langOf(brand.eyebrow)}
          className="mt-6 animate-rise text-[0.7rem] font-extrabold uppercase tracking-[0.4em] text-brand [animation-delay:80ms] sm:text-xs"
        >
          {tx(brand.eyebrow)}
        </p>

        <div className="relative mt-6 animate-rise [animation-delay:140ms]">
          <InfinityLoop className="pointer-events-none absolute left-1/2 top-1/2 -z-10 w-[min(118%,52rem)] -translate-x-1/2 -translate-y-1/2" />
          <h1 className="relative font-display text-[clamp(6rem,30vw,14rem)] uppercase leading-[0.82] tracking-tight">
            <span aria-hidden="true" className="text-stroke absolute inset-0 translate-x-[0.04em] translate-y-[0.04em] opacity-50">
              {title}
            </span>
            <span className="relative bg-gradient-to-b from-chalk via-chalk to-brand-bright bg-clip-text text-transparent">
              {title}
            </span>
          </h1>
        </div>

        <p className="mx-auto mt-6 max-w-md animate-rise text-base font-medium text-mist [animation-delay:200ms] sm:text-lg">
          {tx(brand.tagline)}
        </p>

        <div className="mt-8 flex animate-rise flex-wrap items-center justify-center gap-3 [animation-delay:260ms]">
          <span className="rounded-full border border-forest-700 bg-forest-950/80 px-4 py-2 text-sm font-bold text-chalk">
            {t('hero.stats', categoryCount, itemCount)}
          </span>
          <a
            href={`#${menuAnchor}`}
            className="group flex items-center gap-2 rounded-full bg-brand px-5 py-2 text-sm font-extrabold text-ink shadow-[0_8px_30px_-8px_var(--color-brand)] transition hover:bg-brand-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright"
          >
            {t('hero.cta')}
            <i className="bi bi-arrow-down transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
