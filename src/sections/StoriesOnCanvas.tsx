import React from 'react';
import { ArtistCard } from '@/components/ArtistCard';
import { ArtworkGallery } from '@/components/ArtworkGallery';
import { HeritageDivider } from '@/components/HeritageDivider';
import { SectionReveal } from '@/components/MotionPrimitives';
import { SectionHeading } from '@/components/SectionHeading';
import { ARTISTS } from '@/data/artists';

/**
 * SECTION 04: STORIES ON CANVAS
 * Interactive Picture Rail gallery paired with artist studio profiles.
 */
export const StoriesOnCanvas: React.FC = () => {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="ck-section bg-paper border-b border-rule"
    >
      <div className="space-y-12">
        <div className="ck-container">
          <SectionReveal>
            <div id="gallery-heading">
              <SectionHeading
                roomNumber="04"
                title="Discover the art. Feel the story."
                subtitle="Browse illustrative works suspended along our interactive exhibition rail. Hover, slide, or lift any framed piece to read its backstory, gallery label, and inquiry details."
              />
            </div>
          </SectionReveal>
        </div>

        <ArtworkGallery />

        <div className="ck-container space-y-12">
          <HeritageDivider variant="mandala" label="Artists and collectives" />

          {/* Artist Discovery Grid */}
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-rule pb-4">
              <div>
                <span className="ck-pencil block">Discover the hands</span>
                <h3 className="font-display text-3xl font-normal text-ink mt-1">
                  Artists and studio profiles
                </h3>
              </div>
              <p className="ck-body text-xs max-w-md">
                Profiles below are illustrative samples demonstrating how artist voices and
                disciplines are presented across Chitrakatha.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {ARTISTS.map((artist) => (
                <ArtistCard key={artist.id} artist={artist} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
