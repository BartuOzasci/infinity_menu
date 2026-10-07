/** Logodaki sonsuzluk işaretinden ilham alan, sürekli dönen ışık izi. */
const LOOP = 'M100 50C125 15 175 15 175 50S125 85 100 50 25 15 25 50s50 35 75 0z';

export const InfinityLoop = ({ className = '' }) => (
  <svg viewBox="0 0 200 100" fill="none" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="loop-glow" x1="0" x2="1">
        <stop offset="0" stopColor="var(--color-brand-bright)" />
        <stop offset="1" stopColor="var(--color-brand-deep)" />
      </linearGradient>
    </defs>
    <path d={LOOP} stroke="var(--color-forest-700)" strokeWidth="1.5" opacity="0.55" />
    <path
      d={LOOP}
      pathLength="100"
      stroke="url(#loop-glow)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeDasharray="18 82"
      className="animate-orbit"
      style={{ filter: 'drop-shadow(0 0 6px var(--color-brand))' }}
    />
    <path
      d={LOOP}
      pathLength="100"
      stroke="var(--color-brand)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeDasharray="6 94"
      opacity="0.6"
      className="animate-orbit"
      style={{ animationDelay: '-2.5s' }}
    />
  </svg>
);
