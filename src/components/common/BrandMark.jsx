import { brand } from '../../data/brand';

/** Logo + iki satırlı isim: "INFINITY GYM" / "VITAMIN STOP". */
export const BrandMark = ({ size = 'md' }) => {
  const logoSize = size === 'lg' ? 'size-12 rounded-2xl' : 'size-10 rounded-xl';
  const nameSize = size === 'lg' ? 'text-2xl' : 'text-lg';
  const barSize = size === 'lg' ? 'text-[0.72rem]' : 'text-[0.6rem]';

  return (
    <span className="flex items-center gap-3">
      <img src={brand.logo} alt="" width="48" height="48" className={`${logoSize} ring-1 ring-forest-700`} />
      <span lang="en" className="flex flex-col uppercase">
        <span className={`font-display leading-none tracking-wide ${nameSize}`}>
          {brand.name} <span className="text-brand">{brand.nameAccent}</span>
        </span>
        <span className={`mt-1 font-extrabold leading-none tracking-[0.32em] text-brand-bright ${barSize}`}>
          {brand.barName}
        </span>
      </span>
    </span>
  );
};
