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
  /** Optional asymmetric vertical stagger offset on desktop */
  offsetTop?: boolean;
}

const ASPECT_MAP: Record<Artwork['primaryImage']['aspectRatio'], string> = {
  portrait: 'aspect-[3/4]',
  landscape: 'aspect-[4/3]',
  square: 'aspect-square',
};

const STATUS_BADGE_MAP: Record<Artwork['status'], string> = {
  Available: 'bg-parchment/95 text-vermilion border-vermilion/40',
  Sold: 'bg-charcoal/90 text-ivory border-brass/40',
  'Commission Available': 'bg-ivory/95 text-burnt-orange border-brass/50',
};

/**
 * Museum-editorial artwork card for Stories on Canvas.
 * Varied image ratios, hover image scale (1.045), metadata lift, and minimal serif typography.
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
        className="relative block overflow-hidden border border-[rgba(173,138,80,0.32)] bg-ivory"
      >
        {artwork.primaryImage.url ? (
          <div className={`w-full ${aspectClass} overflow-hidden`}>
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

        {/* Small Availability Label */}
        <span
          className={`absolute top-3.5 left-3.5 ck-meta text-[10px] px-2.5 py-1 border backdrop-blur-xs ${
            STATUS_BADGE_MAP[artwork.status]
          }`}
        >
          {artwork.status}
        </span>
      </Link>

      {/* Minimal Museum Plaque Metadata */}
      <div className="pt-4 space-y-2 ck-artwork-meta-shift">
        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-warm-brown">
          <span>{artwork.artFormLabel}</span>
          <span>{artwork.dimensions.split('(')[0].trim()}</span>
        </div>

        <h3 className="font-serif text-2xl md:text-[1.7rem] leading-snug text-charcoal">
          <Link
            to={`/artworks/${artwork.slug}`}
            className="hover:text-vermilion transition-colors inline-flex items-baseline gap-1.5"
          >
            <span>{artwork.title}</span>
          </Link>
        </h3>

        <p className="text-xs text-warm-brown">
          {artwork.artistName}
          {artwork.region ? ` · ${artwork.region}` : ''}
        </p>

        <p className="text-sm text-warm-brown/95 leading-relaxed line-clamp-2">
          {artwork.shortStory}
        </p>

        <div className="pt-2 flex items-center justify-between gap-3 border-t border-[rgba(173,138,80,0.2)]">
          <div>
            <span className="font-serif text-lg text-charcoal font-medium">
              {artwork.priceInr
                ? `₹${artwork.priceInr.toLocaleString('en-IN')}`
                : 'Commission on Inquiry'}
            </span>
            <span className="block text-[10px] uppercase tracking-[0.12em] text-warm-brown/80">
              Illustrative Sample
            </span>
          </div>

          <Link
            to={`/artworks/${artwork.slug}`}
            className="ck-link-editorial text-xs uppercase tracking-[0.15em] text-charcoal hover:text-vermilion"
          >
            Read Story
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};
