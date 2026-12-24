import React, { useState } from 'react';

interface MithaiImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackLabel?: string;
}

export const MithaiImage: React.FC<MithaiImageProps> = ({
  src,
  alt,
  fallbackLabel,
  className = '',
  loading = 'lazy',
  ...props
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#FFF1DC] text-[#8B2332] border border-[#EDE2D2] p-4 text-center ${className}`}
      >
        <span className="font-serif text-sm font-semibold line-clamp-2">
          {fallbackLabel || alt}
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-[#78675B] mt-1">
          Mahalaxmi Sweets
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
      {...props}
    />
  );
};
