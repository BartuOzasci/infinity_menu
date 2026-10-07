import { brand } from '../../data/brand';

/** Logo + "INFINITY GYM" yazısı. */
export const BrandMark = ({ size = 'md' }) => {
  const logoSize = size === 'lg' ? 'size-12 rounded-2xl' : 'size-10 rounded-xl';
  const textSize = size === 'lg' ? 'text-2xl' : 'text-xl';

  return (
    <span className="flex items-center gap-3">
      <img src={brand.logo} alt="" width="48" height="48" className={`${logoSize} ring-1 ring-forest-700`} />
      <span lang="en" className={`font-display uppercase leading-none tracking-wide ${textSize}`}>
        {brand.name} <span className="text-brand">{brand.nameAccent}</span>
      </span>
    </span>
  );
};
