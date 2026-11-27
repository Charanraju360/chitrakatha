import React from 'react';

interface SectionHeadingProps {
  roomNumber?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

/**
 * Museum editorial heading with exhibition room number, archival metadata label,
 * and Cormorant Garamond display title.
 */
export const SectionHeading: React.FC<SectionHeadingProps> = ({
  roomNumber,
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) => {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <header className={`flex flex-col gap-3 max-w-3xl ${alignment} ${className}`}>
      <div className="flex items-center gap-3">
        {roomNumber && (
          <span className="ck-meta text-madder font-semibold tracking-[0.22em]">
            Vedika {roomNumber}
          </span>
        )}
        {roomNumber && <span className="h-px w-6 bg-ochre" aria-hidden="true" />}
        <span className="ck-meta text-madder">{eyebrow}</span>
      </div>

      <h2 className="ck-heading-section text-indigo-deep">{title}</h2>

      {subtitle && (
        <p className="ck-body max-w-2xl mt-1">{subtitle}</p>
      )}
    </header>
  );
};
