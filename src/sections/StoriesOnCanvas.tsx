import React from 'react';
import { ArtistCard } from '@/components/ArtistCard';
import { ArtworkGallery } from '@/components/ArtworkGallery';
import { HeritageDivider } from '@/components/HeritageDivider';
import { SectionReveal } from '@/components/MotionPrimitives';
import { SectionHeading } from '@/components/SectionHeading';
import { ARTISTS } from '@/data/artists';

/**
 * SECTION 04 — STORIES ON CANVAS ("Discover the Art. Feel the Story.")
 * Main editorial artwork discovery gallery with physics-based hanging Picture Rail
 * paired with artist discovery profiles.
 */
export const StoriesOnCanvas: React.FC = () => {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="ck-section bg-parchment border-b border-[rgba(173,138,80,0.28)]"
    >
      <div className="space-y-12">
        <div className="ck-container">
          <SectionReveal>
            <div id="gallery-heading">
              <SectionHeading
                roomNumber="04"
                eyebrow="Stories on Canvas"
                title="Discover the Art. Feel the Story."
                subtitle="Browse illustrative works suspended along our interactive exhibition rail. Hover, slide, or lift any framed piece to read its backstory, gallery label, and inquiry details."
              />
            </div>
          </SectionReveal>
        </div>

        <ArtworkGallery />

        <div className="ck-container space-y-12">
          <HeritageDivider variant="mandala" label="Artists & Collectives" />

          {/* Artist Discovery Grid */}
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="ck-meta text-madder block">Discover the Hands</span>
                <h3 className="font-serif text-3xl md:text-4xl text-indigo-deep mt-1">
                  Artists &amp; Studio Profiles
                </h3>
              </div>
              <p className="font-sans text-xs text-charcoal max-w-md">
                Profiles below are clearly labelled illustrative samples demonstrating how artist
                voices and disciplines are presented across Chitrakatha.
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
