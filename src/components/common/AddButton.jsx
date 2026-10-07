/**
 * Yuvarlak "+" butonu. Listede adet varsa adedi gösterir.
 * tone="dark" → yeşil zemin üzerinde (Havlu & Shaker kartı) kullanılır.
 */
export const AddButton = ({ qty = 0, onClick, label, tone = 'light' }) => {
  const idle =
    tone === 'dark'
      ? 'border-ink/70 text-ink hover:bg-ink hover:text-brand'
      : 'border-forest-600 text-brand-bright hover:border-brand hover:bg-brand hover:text-ink';
  const active = tone === 'dark' ? 'border-ink bg-ink text-brand-bright' : 'border-brand bg-brand text-ink';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`grid size-9 shrink-0 place-items-center rounded-full border-2 text-sm font-extrabold transition-colors active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-bright ${
        qty > 0 ? active : idle
      }`}
    >
      {qty > 0 ? (
        <span key={qty} className="animate-pop tabular-nums">
          {qty}
        </span>
      ) : (
        <i className="bi bi-plus-lg" aria-hidden="true" />
      )}
    </button>
  );
};
