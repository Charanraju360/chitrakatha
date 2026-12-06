import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { IllustrativePlaceholder } from '@/components/IllustrativePlaceholder';
import type { Artwork } from '@/data/types';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { EDITORIAL_EASE, MOTION_TIMING } from '@/lib/motion';

interface ArtworkCardProps {
  artwork: Artwork;
  offsetTop?: boolean;
}

const ASPECT_MAP: Record<Artwork['primaryImage']['aspectRatio'], string> = {
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
};

const STATUS_BADGE_MAP: Record<Artwork['status'], string> = {
  Available: 'bg-card text-ink border-card-edge',
  Sold: 'bg-ink text-paper border-ink',
  'Commission Available': 'bg-paper-2 text-ink border-rule',
};

/**
 * Atelier matted artwork card for Stories on Canvas.
 */
export const ArtworkCard: React.FC<ArtworkCardProps> = ({ artwork, offsetTop = false }) => {
  const prefersReducedMotion = useReducedMotion();
  const aspectClass = ASPECT_MAP[artwork.primaryImage.aspectRatio];

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
      transition={{ duration: MOTION_TIMING.hover, ease: EDITORIAL_EASE }}
      className={`group flex flex-col ${offsetTop ? 'lg:mt-10' : ''}`}
    >
      <Link
        to={`/artworks/${artwork.slug}`}
        className="relative block overflow-hidden ck-mat border border-card-edge"
      >
        {artwork.primaryImage.url ? (
          <div className={`w-full ${aspectClass} overflow-hidden border border-card-edge bg-paper-2`}>
            <img
              src={artwork.primaryImage.url}
              alt={artwork.primaryImage.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover ck-image-zoom"
            />
          </div>
        ) : (
          <IllustrativePlaceholder
            label={artwork.title}
            caption={artwork.primaryImage.alt}
            aspectClass={aspectClass}
          />
        )}

        <span
          className={`absolute top-5 left-5 text-xs px-2.5 py-0.5 border ${STATUS_BADGE_MAP[artwork.status]}`}
        >
          {artwork.status}
        </span>
      </Link>

      {/* Wall Plaque Metadata */}
      <div className="pt-4 space-y-2 ck-artwork-meta-shift">
        <div className="flex items-center justify-between gap-2 ck-pencil">
          <span>{artwork.artFormLabel}</span>
          <span>{artwork.dimensions.split('(')[0].trim()}</span>
        </div>

        <h3 className="font-display text-2xl font-normal leading-snug text-ink">
          <Link
            to={`/artworks/${artwork.slug}`}
            className="hover:text-accent transition-colors inline-flex items-baseline gap-1.5"
          >
            <span>{artwork.title}</span>
          </Link>
        </h3>

        <p className="text-xs text-muted">
          {artwork.artistName}
          {artwork.region ? `, ${artwork.region}` : ''}
        </p>

        <p className="ck-body text-sm line-clamp-2">
          {artwork.shortStory}
        </p>

        <div className="pt-3 flex items-center justify-between gap-3 border-t border-rule">
          <div>
            <span className="font-display text-lg text-ink num">
              {artwork.priceInr
                ? `₹${artwork.priceInr.toLocaleString('en-IN')}`
                : 'Commission on inquiry'}
            </span>
            <span className="block ck-pencil">
              Illustrative sample
            </span>
          </div>

          <Link
            to={`/artworks/${artwork.slug}`}
            className="ck-link-slate text-sm whitespace-nowrap"
          >
            Read story
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};
