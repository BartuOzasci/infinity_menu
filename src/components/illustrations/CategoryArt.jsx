/**
 * Kategoriler için özel çizilmiş çizgi illüstrasyonlar (48×48).
 * Renk `currentColor` ile gelir; text-* sınıfıyla boyanır.
 */
const ART = {
  coffee: (
    <>
      <path d="M10 20h24v9a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10z" />
      <path d="M34 23h3a5 5 0 0 1 0 10h-3.5" />
      <path d="M7 43h32" />
      <path d="M17 8c-2 2.5 2 4.5 0 7M24 6c-2 2.5 2 4.5 0 7M31 8c-2 2.5 2 4.5 0 7" />
    </>
  ),
  soda: (
    <>
      <path d="M12 14h24l-3 28H15z" />
      <path d="M25 34 31.5 5H37" />
      <path d="M13.6 23h20.8" />
      <circle cx="19" cy="30" r="1.4" />
      <circle cx="23" cy="36" r="1.4" />
      <circle cx="29" cy="28" r="1" />
    </>
  ),
  juice: (
    <>
      <path d="M27.7 16H13l2.5 26h15l2.2-22.5" />
      <path d="M14.5 25h17" />
      <circle cx="34" cy="13" r="7" />
      <path d="M34 13V7.5M34 13l4.8 2.8M34 13l-4.8 2.8" />
    </>
  ),
  icedCoffee: (
    <>
      <path d="M14 12h20l-2.5 30h-15z" />
      <path d="M14.8 16h18.4" />
      <rect x="20" y="19" width="7" height="7" rx="1.5" transform="rotate(-12 23.5 22.5)" />
      <rect x="23" y="28" width="6.5" height="6.5" rx="1.5" transform="rotate(10 26.25 31.25)" />
      <path d="M18.5 38 15 4h-4" />
    </>
  ),
  proteinBar: (
    <g transform="rotate(-20 24 24)">
      <rect x="6" y="17" width="36" height="14" rx="2.5" />
      <path d="M11 17v14M37 17v14" />
      <path d="M17 22h11M17 26h7" />
    </g>
  ),
  tea: (
    <>
      <path d="M15 8h18c0 6-4 9-4 14s5 7 5 12c0 4-4 6-10 6s-10-2-10-6c0-5 5-7 5-12s-4-8-4-14z" />
      <path d="M16.6 14h14.8" />
      <path d="M8 44h32" />
    </>
  ),
  supplement: (
    <>
      <path d="M14 16h20l-2 26a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2z" />
      <rect x="12.5" y="11" width="23" height="5" rx="1.5" />
      <path d="M18 11V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3" />
      <path d="M26 22l-5 9h4.5l-2 8 6.5-10h-4.5l2-7z" />
    </>
  ),
  towel: (
    <>
      <circle cx="15" cy="24" r="9" />
      <path d="M15 24a2 2 0 0 1 4 0a4 4 0 0 1-8 0a6 6 0 0 1 12 0" />
      <path d="M15 15h19a9 9 0 0 1 0 18H15" />
      <path d="M28 15v18" />
    </>
  ),
};

ART.shaker = ART.supplement;

export const CategoryArt = ({ name, className = 'size-10', strokeWidth = 2.4, title }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    role={title ? 'img' : undefined}
    aria-hidden={title ? undefined : true}
  >
    {title && <title>{title}</title>}
    {ART[name] ?? ART.coffee}
  </svg>
);
