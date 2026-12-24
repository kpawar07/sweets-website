import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

/**
 * Original lightweight SVG wordmark & lotus crest for Mahalaxmi Sweets.
 * Crafted in champagne gold and accent maroon to reflect Indian tradition and elegance.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false, className = '' }) => {
  const iconSize = compact ? 36 : 42;

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle cx="32" cy="32" r="29" fill="#FFFCF6" stroke="#C49A45" strokeWidth="1.6" />
        <circle
          cx="32"
          cy="32"
          r="24"
          stroke="#E7C98B"
          strokeWidth="0.9"
          strokeDasharray="2.5 2.5"
        />
        {/* Traditional stylized lotus crest */}
        <path d="M32 13C36.8 20.5 39.2 27.5 32 37C24.8 27.5 27.2 20.5 32 13Z" fill="#8B2332" />
        <path d="M17.5 27.5C23.8 25.5 28.5 29 30.4 37C22.8 36.5 18.8 33 17.5 27.5Z" fill="#C49A45" />
        <path d="M46.5 27.5C40.2 25.5 35.5 29 33.6 37C41.2 36.5 45.2 33 46.5 27.5Z" fill="#C49A45" />
        <circle cx="32" cy="24.5" r="2.2" fill="#E7C98B" />
        <path
          d="M20.5 44.5C26.5 48 37.5 48 43.5 44.5"
          stroke="#C49A45"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="32" cy="49.5" r="1.4" fill="#8B2332" />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className="font-serif font-semibold tracking-[0.04em] text-[#382820]"
          style={{ fontSize: compact ? '1.18rem' : '1.42rem' }}
        >
          Mahalaxmi
        </span>
        <span
          className="font-sans font-medium uppercase tracking-[0.28em] text-[#8B2332] mt-0.5"
          style={{ fontSize: compact ? '0.56rem' : '0.62rem' }}
        >
          Sweets
        </span>
      </span>
    </span>
  );
};
