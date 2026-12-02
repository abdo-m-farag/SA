import { useEffect, useState } from 'react';

export const FALLBACK_PRODUCT_IMAGE = '/images/products/fallback.jpg';

export default function ProductImage({ src, alt = 'Product image', size = 'md' }) {
  const normalizedSrc = src && String(src).trim() ? String(src).trim() : FALLBACK_PRODUCT_IMAGE;
  const [imgSrc, setImgSrc] = useState(normalizedSrc);

  useEffect(() => {
    setImgSrc(normalizedSrc);
  }, [normalizedSrc]);

  const handleError = () => {
    if (imgSrc !== FALLBACK_PRODUCT_IMAGE) {
      setImgSrc(FALLBACK_PRODUCT_IMAGE);
    }
  };

  const containerClasses =
    size === 'lg'
      ? 'aspect-square w-full max-h-96 rounded-2xl border border-slate-100 bg-white p-4'
      : size === 'sm'
        ? 'h-16 w-16 shrink-0 rounded-xl border border-slate-100 bg-white p-1.5'
        : 'aspect-[4/3] w-full rounded-xl border border-slate-100 bg-white p-3';

  return (
    <div className={`flex items-center justify-center overflow-hidden ${containerClasses}`}>
      <img
        src={imgSrc}
        alt={alt}
        onError={handleError}
        loading="lazy"
        className="h-full w-full object-contain"
      />
    </div>
  );
}
