import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { IllustrativePlaceholder } from '@/components/IllustrativePlaceholder';
import type { ArtForm } from '@/data/types';

interface ArtFormCardProps {
  artForm: ArtForm;
  layoutVariant?: 'featured' | 'tall' | 'wide' | 'compact';
  isSelected?: boolean;
  onSelect: (artForm: ArtForm) => void;
}

/**
 * Atelier art-form showcase card on cotton card stock.
 */
export const ArtFormCard: React.FC<ArtFormCardProps> = ({
  artForm,
  layoutVariant = 'tall',
  isSelected = false,
  onSelect,
}) => {
  const aspectClasses: Record<NonNullable<ArtFormCardProps['layoutVariant']>, string> = {
    featured: 'aspect-[4/5] lg:aspect-[5/6]',
    tall: 'aspect-[3/4]',
    wide: 'aspect-[4/3]',
    compact: 'aspect-[1/1]',
  };

  const isHorizontalFeature = layoutVariant === 'wide';

  return (
    <article
      className={`group ck-stock border transition-colors duration-200 ${
        isSelected ? 'border-ink ring-1 ring-ink' : 'border-card-edge hover:border-ink/50'
      }`}
    >
      <div
        className={`grid grid-cols-1 ${
          isHorizontalFeature ? 'md:grid-cols-12 items-stretch' : ''
        }`}
      >
        {/* Image Trigger */}
        <button
          type="button"
          onClick={() => onSelect(artForm)}
          aria-expanded={isSelected}
          aria-label={`Inspect ${artForm.title} details`}
          className={`relative block w-full text-left overflow-hidden bg-paper-2 cursor-pointer ${
            isHorizontalFeature ? 'md:col-span-6' : ''
          }`}
        >
          {artForm.image.url ? (
            <div className={`w-full h-full ${aspectClasses[layoutVariant]} overflow-hidden`}>
              <img
                src={artForm.image.url}
                alt={artForm.image.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover ck-image-zoom"
              />
            </div>
          ) : (
            <IllustrativePlaceholder
              label={artForm.title}
              caption={artForm.image.alt}
              aspectClass={aspectClasses[layoutVariant]}
            />
          )}

          <span className="absolute top-3 left-3 bg-card border border-card-edge px-2.5 py-0.5 text-xs text-ink num">
            {artForm.number}
          </span>
        </button>

        {/* Copy & Actions */}
        <div
          className={`p-6 flex flex-col justify-between gap-5 ${
            isHorizontalFeature ? 'md:col-span-6 md:p-8' : ''
          }`}
        >
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="ck-pencil">{artForm.classification}</span>
              {isSelected && (
                <span className="text-xs text-accent font-medium">Selected</span>
              )}
            </div>

            <h4 className="font-display text-2xl md:text-3xl font-normal text-ink leading-tight">
              <button
                type="button"
                onClick={() => onSelect(artForm)}
                className="text-left hover:text-accent transition-colors cursor-pointer"
              >
                {artForm.title}
              </button>
            </h4>

            <p className="ck-body text-sm">{artForm.shortIntro}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-rule">
            <button
              type="button"
              onClick={() => onSelect(artForm)}
              className="ck-btn ck-btn-sm whitespace-nowrap"
            >
              {isSelected ? 'Viewing details' : 'Discover'}
              <ArrowRight size={14} strokeWidth={1.5} />
            </button>

            <Link
              to={`/art-forms/${artForm.slug}`}
              className="ck-link-slate text-sm whitespace-nowrap"
            >
              Full essay
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};
