import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Info } from 'lucide-react';
import { HeritageDivider } from '@/components/HeritageDivider';
import { IllustrativePlaceholder } from '@/components/IllustrativePlaceholder';
import { InquiryForm } from '@/components/InquiryForm';
import { RevealItem, SectionReveal } from '@/components/MotionPrimitives';
import { ARTISTS } from '@/data/artists';
import type { Artwork } from '@/data/types';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { EDITORIAL_EASE, MOTION_TIMING } from '@/lib/motion';

interface ArtworkDetailProps {
  artwork: Artwork;
}

/**
 * Full museum-catalogue artwork detail view with primary + process photography,
 * backstory, cultural context, artist attribution, specifications, and WhatsApp/curatorial inquiry.
 */
export const ArtworkDetail: React.FC<ArtworkDetailProps> = ({ artwork }) => {
  const prefersReducedMotion = useReducedMotion();
  const artist = ARTISTS.find((a) => a.id === artwork.artistId);

  const galleryFrames = [
    {
      url: artwork.primaryImage.url,
      alt: artwork.primaryImage.alt,
      caption: 'Primary exhibition plate',
    },
    ...artwork.processImages,
  ].filter((frame) => Boolean(frame.url));

  const [activeIndex, setActiveIndex] = useState(0);
  const currentFrame = galleryFrames[activeIndex];

  return (
    <article className="ck-container pt-28 md:pt-36 pb-24 space-y-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/#gallery"
          className="ck-link-editorial text-xs uppercase tracking-[0.16em] text-warm-brown hover:text-vermilion"
        >
          <ArrowLeft size={14} /> Back to Stories on Canvas
        </Link>

        <span className="ck-meta text-[11px] px-3 py-1 border border-brass/40 bg-ivory text-charcoal">
          {artwork.status}
        </span>
      </div>

      {/* Main Exhibition Two-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Primary & Process Photography */}
        <div className="lg:col-span-7 space-y-5">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, clipPath: 'inset(6% 0% 0% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: MOTION_TIMING.section, ease: EDITORIAL_EASE }}
            className="border border-[rgba(173,138,80,0.38)] bg-ivory overflow-hidden"
          >
            {currentFrame ? (
              <img
                src={currentFrame.url}
                alt={currentFrame.alt}
                className="w-full max-h-[78vh] object-cover"
              />
            ) : (
              <IllustrativePlaceholder
                label={artwork.title}
                caption={artwork.primaryImage.alt}
                aspectClass="aspect-[4/5]"
              />
            )}
          </motion.div>

          {currentFrame && (
            <p className="text-xs text-warm-brown italic font-serif">
              {currentFrame.caption}
            </p>
          )}

          {/* Process & Detail Thumbnails */}
          {galleryFrames.length > 1 && (
            <div className="space-y-2 pt-2">
              <span className="ck-meta text-brass block">Exhibition &amp; Process Plates</span>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {galleryFrames.map((frame, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={`${frame.caption}-${idx}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`border overflow-hidden text-left transition-colors ${
                        active
                          ? 'border-vermilion ring-1 ring-vermilion'
                          : 'border-[rgba(173,138,80,0.35)] opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={frame.url}
                        alt={frame.alt}
                        className="w-full aspect-[4/3] object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right: Story, Metadata & Inquiry */}
        <div className="lg:col-span-5 space-y-7">
          <SectionReveal stagger className="space-y-4">
            <RevealItem>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/art-forms/${artwork.artFormSlug}`}
                  className="ck-meta text-vermilion hover:text-indian-red"
                >
                  {artwork.artFormLabel}
                </Link>
                <span className="h-px w-5 bg-brass/60" aria-hidden="true" />
                <span className="ck-meta text-warm-brown">{artwork.classification}</span>
              </div>
            </RevealItem>

            <RevealItem>
              <h1 className="ck-heading-artwork text-charcoal">{artwork.title}</h1>
            </RevealItem>

            <RevealItem>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-warm-brown">
                <span>
                  By{' '}
                  {artist ? (
                    <Link
                      to={`/artists/${artist.slug}`}
                      className="text-charcoal font-medium hover:text-vermilion underline underline-offset-4 decoration-brass/50"
                    >
                      {artist.name}
                    </Link>
                  ) : (
                    <strong className="text-charcoal font-medium">{artwork.artistName}</strong>
                  )}
                </span>
                {artwork.region && <span className="text-xs">{artwork.region}</span>}
              </div>
            </RevealItem>
          </SectionReveal>

          <HeritageDivider variant="hairline" />

          {/* Price & Illustrative Notice */}
          <div className="flex items-baseline justify-between gap-4 bg-ivory/70 border border-[rgba(173,138,80,0.3)] px-5 py-4">
            <div>
              <span className="ck-meta text-brass block">Illustrative Valuation</span>
              <p className="font-serif text-3xl text-charcoal mt-0.5">
                {artwork.priceInr
                  ? `₹${artwork.priceInr.toLocaleString('en-IN')}`
                  : 'Custom Quote'}
              </p>
            </div>
            <span className="text-xs text-warm-brown text-right max-w-[12rem]">
              {artwork.priceNote}
            </span>
          </div>

          {/* Complete Backstory & Cultural Context */}
          <div className="space-y-4">
            <h2 className="ck-meta text-brass">The Story Within the Work</h2>
            <p className="ck-body">{artwork.backstory}</p>
            <p className="text-sm text-warm-brown leading-relaxed">
              {artwork.culturalBackground}
            </p>
          </div>

          {/* Museum Plaque Specifications */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-y border-[rgba(173,138,80,0.28)] py-5 text-sm">
            <div>
              <dt className="ck-meta text-[10px] text-brass">Medium</dt>
              <dd className="text-charcoal mt-1">{artwork.medium}</dd>
            </div>
            <div>
              <dt className="ck-meta text-[10px] text-brass">Dimensions</dt>
              <dd className="text-charcoal mt-1">{artwork.dimensions}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="ck-meta text-[10px] text-brass">Materials &amp; Techniques</dt>
              <dd className="text-warm-brown mt-1">
                {artwork.materialsAndTechniques.join(' · ')}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="ck-meta text-[10px] text-brass">Framing &amp; Presentation</dt>
              <dd className="text-warm-brown mt-1">{artwork.framingInfo}</dd>
            </div>
          </dl>

          {/* Artist Profile Card Summary */}
          {artist && (
            <div className="border border-[rgba(173,138,80,0.3)] bg-parchment p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="ck-meta text-vermilion">Artist Attribution</span>
                <Link
                  to={`/artists/${artist.slug}`}
                  className="ck-link-editorial text-xs uppercase tracking-[0.14em] text-charcoal hover:text-vermilion"
                >
                  Full Profile <ArrowUpRight size={13} />
                </Link>
              </div>
              <p className="font-serif text-xl text-charcoal">{artist.name}</p>
              <p className="font-serif italic text-base text-warm-brown">
                “{artist.voiceQuote}”
              </p>
            </div>
          )}

          {artwork.isIllustrativeSample && (
            <div className="flex items-start gap-2.5 text-xs text-warm-brown bg-ivory/45 border border-[rgba(173,138,80,0.25)] p-3.5">
              <Info size={15} className="text-brass shrink-0 mt-0.5" />
              <span>
                This listing is an illustrative sample entry prepared for the Chitrakatha
                exhibition. Availability and pricing are confirmed directly with the studio upon
                inquiry.
              </span>
            </div>
          )}

          {/* Purchase / Inquiry Form with Prefilled WhatsApp */}
          <InquiryForm
            contextType="artwork"
            artworkTitle={artwork.title}
            artistName={artwork.artistName}
            medium={artwork.medium}
            priceInr={artwork.priceInr}
            compact
          />
        </div>
      </div>
    </article>
  );
};
