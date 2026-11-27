import React from 'react';

interface IllustrativePlaceholderProps {
  label: string;
  caption?: string;
  aspectClass?: string;
  tone?: 'ivory' | 'terracotta' | 'charcoal';
}

/**
 * Archival visual placeholder clearly marked for replacement with authentic photography.
 * Conforms to Section 14 photography requirements without fabricating stock imagery.
 */
export const IllustrativePlaceholder: React.FC<IllustrativePlaceholderProps> = ({
  label,
  caption = 'Visual Placeholder — Replace with authentic curated artwork photography',
  aspectClass = 'aspect-[4/5]',
  tone = 'ivory',
}) => {
  const toneClasses = {
    ivory: 'bg-ivory text-charcoal border-[rgba(173,138,80,0.4)]',
    terracotta: 'bg-[#E9D8C2] text-charcoal border-[rgba(167,71,42,0.35)]',
    charcoal: 'bg-charcoal text-parchment border-[rgba(173,138,80,0.4)]',
  }[tone];

  return (
    <div
      className={`relative w-full ${aspectClass} ${toneClasses} border flex flex-col justify-between p-6 md:p-8 overflow-hidden`}
      role="img"
      aria-label={`${label} — ${caption}`}
    >
      {/* Subtle geometric frame lines */}
      <div
        className="pointer-events-none absolute inset-3 border border-[rgba(173,138,80,0.28)]"
        aria-hidden="true"
      />

      <div className="relative flex items-center justify-between gap-2">
        <span className="ck-meta text-brass">Archival Plate</span>
        <span className="ck-meta text-[10px] px-2 py-0.5 border border-brass/40 text-warm-brown">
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
          className="mx-auto text-brass/75"
        >
          <circle cx="18" cy="18" r="14" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" />
          <circle cx="18" cy="18" r="6" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="18" cy="18" r="1.5" fill="currentColor" />
        </svg>
        <p className="font-serif text-xl md:text-2xl">{label}</p>
      </div>

      <p className="relative text-xs text-warm-brown text-center leading-relaxed">
        {caption}
      </p>
    </div>
  );
};
