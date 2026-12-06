import React from 'react';

interface IllustrativePlaceholderProps {
  label: string;
  caption?: string;
  aspectClass?: string;
  tone?: 'ivory' | 'terracotta' | 'charcoal';
}

/**
 * Archival visual placeholder on Atelier cotton stock.
 */
export const IllustrativePlaceholder: React.FC<IllustrativePlaceholderProps> = ({
  label,
  caption = 'Visual placeholder, replace with curated artwork photography',
  aspectClass = 'aspect-[4/5]',
  tone = 'ivory',
}) => {
  const toneClasses = {
    ivory: 'bg-paper-2 text-ink border-rule',
    terracotta: 'bg-paper-3 text-ink border-rule',
    charcoal: 'bg-ink text-paper border-rule',
  }[tone];

  return (
    <div
      className={`relative w-full ${aspectClass} ${toneClasses} border flex flex-col justify-between p-6 md:p-8 overflow-hidden`}
      role="img"
      aria-label={`${label}, ${caption}`}
    >
      <div
        className="pointer-events-none absolute inset-3 border border-card-edge"
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between gap-2">
        <span className="ck-pencil">Archival plate</span>
        <span className="ck-pencil px-2 py-0.5 border border-rule rounded-pill">
          Placeholder
        </span>
      </div>

      <div className="relative my-auto py-6 text-center space-y-2">
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mx-auto text-muted"
        >
          <circle cx="18" cy="18" r="14" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" />
          <circle cx="18" cy="18" r="6" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="18" cy="18" r="1.5" fill="currentColor" />
        </svg>
        <p className="font-display text-xl md:text-2xl font-normal">{label}</p>
      </div>

      <p className="relative text-xs text-muted text-center leading-relaxed">
        {caption}
      </p>
    </div>
  );
};
