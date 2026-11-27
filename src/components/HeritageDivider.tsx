import React from 'react';

interface HeritageDividerProps {
  variant?: 'hairline' | 'floral' | 'mandala';
  label?: string;
  className?: string;
}

/**
 * Subtle antique-brass cultural divider inspired by Indian manuscript hairlines,
 * Kalamkari botanical symmetry, and circular geometry.
 */
export const HeritageDivider: React.FC<HeritageDividerProps> = ({
  variant = 'floral',
  label,
  className = '',
}) => {
  if (variant === 'hairline') {
    return (
      <div className={`w-full py-2 ${className}`} role="separator" aria-hidden={!label}>
        <div className="ck-hairline w-full" />
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center gap-4 py-4 ${className}`}
      role="separator"
      aria-label={label || 'Exhibition divider'}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-madder/35 to-ochre/50" />

      {variant === 'floral' ? (
        <svg
          width="36"
          height="20"
          viewBox="0 0 36 20"
          fill="none"
          aria-hidden="true"
          className="text-madder shrink-0"
        >
          <path
            d="M18 2C19.8 6.2 22.8 8.8 27 10C22.8 11.2 19.8 13.8 18 18C16.2 13.8 13.2 11.2 9 10C13.2 8.8 16.2 6.2 18 2Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <circle cx="18" cy="10" r="1.6" fill="#D49B27" />
          <circle cx="4" cy="10" r="1.2" fill="currentColor" opacity="0.65" />
          <circle cx="32" cy="10" r="1.2" fill="currentColor" opacity="0.65" />
        </svg>
      ) : (
        <svg
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="text-ochre-dark shrink-0"
        >
          <circle cx="14" cy="14" r="9.5" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 2" />
          <circle cx="14" cy="14" r="4.5" stroke="#8B1E24" strokeWidth="0.9" />
          <circle cx="14" cy="14" r="1.4" fill="currentColor" />
        </svg>
      )}

      {label && (
        <span className="ck-meta text-madder px-1 shrink-0">{label}</span>
      )}

      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-madder/35 to-ochre/50" />
    </div>
  );
};
