import React from 'react';

interface CalligraphicHeadingProps {
  text: string;
  subtitle?: string;
  as?: 'h1' | 'h2' | 'h3';
  align?: 'center' | 'left';
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Recreates the romantic antique editorial typography from the reference:
 * an ornate flourishing Pinyon Script initial capital seamlessly paired
 * with tracked classical Cormorant Garamond serif typography.
 */
export const CalligraphicHeading: React.FC<CalligraphicHeadingProps> = ({
  text,
  subtitle,
  as = 'h2',
  align = 'center',
  tone = 'dark',
  className = '',
}) => {
  const trimmed = text.trim();
  const initial = trimmed.charAt(0);
  const rest = trimmed.slice(1);
  const Tag = as;

  const textColor = tone === 'light' ? 'text-[#FAF4F2]' : 'text-[#3A2723]';
  const subColor = tone === 'light' ? 'text-[#E8CFCB]' : 'text-[#69504A]';
  const alignmentClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignmentClass} ${className}`}>
      <Tag
        className={`font-serif font-normal tracking-[0.14em] uppercase leading-tight [text-wrap:balance] ${textColor} ${
          as === 'h1'
            ? 'text-3xl sm:text-5xl lg:text-[3.25rem]'
            : as === 'h2'
              ? 'text-2xl sm:text-3xl lg:text-[2.15rem]'
              : 'text-xl sm:text-2xl'
        }`}
      >
        <span
          className={`font-script normal-case tracking-normal inline-block mr-0.5 align-baseline leading-none ${
            as === 'h1'
              ? 'text-6xl sm:text-7xl lg:text-[5.25rem]'
              : as === 'h2'
                ? 'text-5xl sm:text-6xl lg:text-[3.85rem]'
                : 'text-4xl sm:text-5xl'
          }`}
        >
          {initial}
        </span>
        <span className="italic font-normal">{rest}</span>
      </Tag>
      {subtitle && (
        <p
          className={`mt-2.5 text-sm sm:text-base italic tracking-wide max-w-xl ${subColor}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
