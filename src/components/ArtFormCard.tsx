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
 * Editorial art-form showcase card with varied asymmetric layouts,
 * numbered exhibition tags, and selection indicators.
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
      className={`group border transition-colors duration-300 ${
        isSelected
          ? 'border-madder bg-ivory/85 shadow-sm'
          : 'border-indigo/20 bg-parchment hover:border-ochre'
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
          className={`relative block w-full text-left overflow-hidden bg-ivory focus-visible:outline-none ${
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

          <span className="absolute top-3.5 left-3.5 bg-cream/95 border border-ochre/65 px-2.5 py-1 ck-meta text-[10px] text-madder font-bold">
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
              <span className="ck-meta text-[10px] text-madder">{artForm.classification}</span>
              {isSelected && (
                <span className="ck-meta text-[10px] text-ochre-dark font-semibold">Selected</span>
              )}
            </div>

            <h4 className="font-serif text-2xl md:text-3xl text-indigo-deep leading-tight">
              <button
                type="button"
                onClick={() => onSelect(artForm)}
                className="text-left hover:text-madder transition-colors"
              >
                {artForm.title}
              </button>
            </h4>

            <p className="font-sans text-sm text-charcoal leading-relaxed">{artForm.shortIntro}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-ochre/30">
            <button
              type="button"
              onClick={() => onSelect(artForm)}
              className="inline-flex items-center gap-2 bg-ochre/20 border border-ochre/60 px-3 py-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-madder hover:bg-madder hover:text-[#FAF6ED] hover:border-madder transition-colors"
            >
              {isSelected ? 'Viewing Details' : 'Discover Expression'}
              <ArrowRight size={14} />
            </button>

            <Link
              to={`/art-forms/${artForm.slug}`}
              className="ck-link-editorial text-xs uppercase tracking-[0.15em] font-medium text-madder hover:text-indigo-deep"
            >
              Full Page
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};
