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
 * Atelier museum-catalogue artwork detail view.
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
          className="ck-link-slate text-sm"
        >
          <ArrowLeft size={14} strokeWidth={1.5} /> Back to Stories on Canvas
        </Link>

        <span className="text-xs px-3 py-1 border border-card-edge bg-card text-ink rounded-pill">
          {artwork.status}
        </span>
      </div>

      {/* Main Exhibition Two-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Matted Primary & Process Photography */}
        <div className="lg:col-span-7 space-y-5">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, clipPath: 'inset(6% 0% 0% 0%)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: MOTION_TIMING.section, ease: EDITORIAL_EASE }}
            className="ck-mat border border-card-edge"
          >
            {currentFrame ? (
              <div className="overflow-hidden border border-card-edge bg-paper-2">
                <img
                  src={currentFrame.url}
                  alt={currentFrame.alt}
                  className="w-full max-h-[75vh] object-cover"
                />
              </div>
            ) : (
              <IllustrativePlaceholder
                label={artwork.title}
                caption={artwork.primaryImage.alt}
                aspectClass="aspect-[4/5]"
              />
            )}
            {currentFrame && (
              <p className="mt-3 ck-pencil">
                {currentFrame.caption}
              </p>
            )}
          </motion.div>

          {/* Process & Detail Thumbnails */}
          {galleryFrames.length > 1 && (
            <div className="space-y-2 pt-2">
              <span className="ck-meta block">Exhibition and process plates</span>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {galleryFrames.map((frame, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={`${frame.caption}-${idx}`}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`border overflow-hidden text-left transition-opacity cursor-pointer ${
                        active
                          ? 'border-ink ring-1 ring-ink'
                          : 'border-card-edge opacity-80 hover:opacity-100'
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
              <div className="flex flex-wrap items-center gap-3 ck-pencil">
                <Link
                  to={`/art-forms/${artwork.artFormSlug}`}
                  className="ck-link-slate text-xs"
                >
                  {artwork.artFormLabel}
                </Link>
                <span>{artwork.classification}</span>
              </div>
            </RevealItem>

            <RevealItem>
              <h1 className="ck-heading-artwork text-ink">{artwork.title}</h1>
            </RevealItem>

            <RevealItem>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-ink-2">
                <span>
                  By{' '}
                  {artist ? (
                    <Link
                      to={`/artists/${artist.slug}`}
                      className="ck-link-slate font-medium"
                    >
                      {artist.name}
                    </Link>
                  ) : (
                    <strong className="text-ink font-medium">{artwork.artistName}</strong>
                  )}
                </span>
                {artwork.region && <span className="text-xs text-muted">{artwork.region}</span>}
              </div>
            </RevealItem>
          </SectionReveal>

          <HeritageDivider variant="hairline" />

          {/* Price & Illustrative Notice */}
          <div className="ck-stock border border-card-edge flex items-baseline justify-between gap-4 px-5 py-4">
            <div>
              <span className="ck-pencil block">Illustrative valuation</span>
              <p className="font-display text-3xl font-light text-ink mt-0.5 num">
                {artwork.priceInr
                  ? `₹${artwork.priceInr.toLocaleString('en-IN')}`
                  : 'Custom quote'}
              </p>
            </div>
            <span className="text-xs text-muted text-right max-w-[12rem]">
              {artwork.priceNote}
            </span>
          </div>

          {/* Complete Backstory & Cultural Context */}
          <div className="space-y-3">
            <h2 className="ck-meta text-ink">The story within the work</h2>
            <p className="ck-body">{artwork.backstory}</p>
            <p className="ck-body text-sm">{artwork.culturalBackground}</p>
          </div>

          {/* Museum Plaque Specifications */}
          <dl className="ck-ruled grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 text-sm">
            <div className="border-t-0">
              <dt className="ck-pencil">Medium</dt>
              <dd className="text-ink mt-1">{artwork.medium}</dd>
            </div>
            <div className="border-t-0">
              <dt className="ck-pencil">Dimensions</dt>
              <dd className="text-ink mt-1">{artwork.dimensions}</dd>
            </div>
            <div className="sm:col-span-2 pt-3">
              <dt className="ck-pencil">Materials and techniques</dt>
              <dd className="text-ink-2 mt-1">
                {artwork.materialsAndTechniques.join(', ')}
              </dd>
            </div>
            <div className="sm:col-span-2 pt-3">
              <dt className="ck-pencil">Framing and presentation</dt>
              <dd className="text-ink-2 mt-1">{artwork.framingInfo}</dd>
            </div>
          </dl>

          {/* Artist Profile Card Summary */}
          {artist && (
            <div className="ck-stock border border-card-edge p-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="ck-pencil">Artist attribution</span>
                <Link
                  to={`/artists/${artist.slug}`}
                  className="ck-link-slate text-xs"
                >
                  Full profile <ArrowUpRight size={13} strokeWidth={1.5} />
                </Link>
              </div>
              <p className="font-display text-xl font-normal text-ink">{artist.name}</p>
              <p className="text-sm text-ink-2">
                “{artist.voiceQuote}”
              </p>
            </div>
          )}

          {artwork.isIllustrativeSample && (
            <div className="flex items-start gap-2.5 text-xs text-muted bg-paper-2 border border-rule p-3.5">
              <Info size={15} className="text-accent shrink-0 mt-0.5" />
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
