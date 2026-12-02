const CATEGORY_GRADIENTS = {
  'Protein Supplements': 'from-orange-100 via-amber-50 to-orange-200 text-orange-700',
  'Gym Equipment': 'from-slate-200 via-slate-100 to-zinc-200 text-slate-700',
  Accessories: 'from-emerald-100 via-teal-50 to-emerald-200 text-emerald-700',
};

export default function ProductPlaceholder({ image, category, size = 'md' }) {
  const gradient =
    CATEGORY_GRADIENTS[category] || 'from-orange-100 via-slate-100 to-orange-200 text-slate-700';

  const sizeClasses =
    size === 'lg'
      ? 'h-64 sm:h-72 text-7xl rounded-2xl'
      : size === 'sm'
        ? 'h-16 w-16 text-2xl rounded-xl shrink-0'
        : 'h-44 text-5xl rounded-xl';

  return (
    <div
      className={`flex items-center justify-center bg-gradient-to-br ${gradient} ${sizeClasses} select-none`}
      aria-hidden="true"
    >
      <span>{image || '🏋️'}</span>
    </div>
  );
}
