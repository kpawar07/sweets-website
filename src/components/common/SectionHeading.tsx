import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'center',
  className = '',
}) => {
  const isCenter = align === 'center';

  return (
    <div className={`${isCenter ? 'text-center mx-auto max-w-2xl' : 'text-left max-w-2xl'} ${className}`}>
      {eyebrow && (
        <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-[#8B2332] mb-2.5">
          {eyebrow}
        </p>
      )}
      <h2
        className="font-serif font-semibold leading-[1.1] text-[#382820]"
        style={{ fontSize: 'clamp(2.1rem, 4vw, 3.25rem)' }}
      >
        {title}
      </h2>
      <div
        className={`mt-4 flex items-center gap-2.5 ${isCenter ? 'justify-center' : 'justify-start'}`}
        aria-hidden="true"
      >
        <span className="h-[1px] w-14 bg-gradient-to-r from-transparent to-[#C49A45]" />
        <span className="h-2 w-2 rotate-45 bg-[#C49A45]" />
        <span className="h-[1px] w-14 bg-gradient-to-l from-transparent to-[#C49A45]" />
      </div>
      {description && (
        <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#78675B]">
          {description}
        </p>
      )}
    </div>
  );
};
