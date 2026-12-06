import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ArtFormCard } from '@/components/ArtFormCard';
import { SectionReveal } from '@/components/MotionPrimitives';
import { SectionHeading } from '@/components/SectionHeading';
import { ART_FORMS } from '@/data/artForms';
import { ARTISTS } from '@/data/artists';
import { ARTWORKS } from '@/data/artworks';
import type { ArtForm } from '@/data/types';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { EDITORIAL_EASE, MOTION_TIMING } from '@/lib/motion';

const STRIP_STAINS = [
  'var(--stain-1)',
  'var(--stain-2)',
  'var(--stain-3)',
  'var(--stain-4)',
  'var(--color-accent)',
  'var(--stain-1)',
  'var(--stain-3)',
] as const;

/**
 * SECTION 03: EXPLORE THE ART FORMS
 * Atelier signature: cotton sample strips on a rail as real tabs,
 * dropping when chosen to reveal the matted plate and wall label,
 * followed by the three curatorial collections.
 */
export const ExploreArtForms: React.FC = () => {
  const [selectedArtForm, setSelectedArtForm] = useState<ArtForm>(ART_FORMS[0]);
  const prefersReducedMotion = useReducedMotion();

  const heritageCollection = useMemo(
    () => ART_FORMS.filter((af) => af.collection === 'heritage-folk'),
    []
  );
  const studioCollection = useMemo(
    () => ART_FORMS.filter((af) => af.collection === 'studio-fine-art'),
    []
  );
  const muralCollection = useMemo(
    () => ART_FORMS.filter((af) => af.collection === 'murals-experiences'),
    []
  );

  const handleSelect = (artForm: ArtForm) => {
    setSelectedArtForm(artForm);
  };

  const relatedArtists = useMemo(
    () => ARTISTS.filter((a) => selectedArtForm.featuredArtistIds.includes(a.id)),
    [selectedArtForm]
  );

  const relatedArtworks = useMemo(
    () => ARTWORKS.filter((aw) => aw.artFormSlug === selectedArtForm.slug),
    [selectedArtForm]
  );

  return (
    <section
      id="art-forms"
      aria-labelledby="art-forms-heading"
      className="ck-section bg-paper-2 border-b border-rule"
    >
      <div className="ck-container space-y-16 md:space-y-20">
        <SectionReveal>
          <div id="art-forms-heading">
            <SectionHeading
              roomNumber="03"
              title="Seven expressions. Countless stories."
              subtitle="Organized across three curatorial collections, distinguishing verified regional craft lineages from contemporary studio and spatial practices."
            />
          </div>
        </SectionReveal>

        {/* ATELIER SAMPLE STRIPS ON A RAIL + SPOTLIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Hanging Sample Strips Rail */}
          <div className="lg:col-span-5 space-y-4">
            <p className="ck-meta text-ink">Select an expression strip</p>
            <div className="relative pt-4">
              <div className="h-px w-full bg-ink/40" aria-hidden="true" />
              <div
                role="tablist"
                aria-label="Seven art form sample strips"
                className="flex gap-2.5 sm:gap-3 overflow-x-auto pb-4 pt-0"
              >
                {ART_FORMS.map((af, idx) => {
                  const selected = selectedArtForm.id === af.id;
                  const stain = STRIP_STAINS[idx % STRIP_STAINS.length];
                  return (
                    <button
                      key={af.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => handleSelect(af)}
                      className={`group relative flex flex-col items-center justify-between w-12 sm:w-14 shrink-0 pt-3 pb-4 px-1.5 ck-stock border transition-transform duration-200 cursor-pointer ${
                        selected
                          ? 'translate-y-4 border-ink ring-1 ring-ink'
                          : 'translate-y-0 border-card-edge hover:translate-y-1.5'
                      }`}
                      style={{ minHeight: '13.5rem' }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full border border-rule bg-paper mb-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span
                        className="text-xs font-body text-ink-2 whitespace-nowrap select-none"
                        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                      >
                        {af.number} {af.title}
                      </span>
                      <span
                        className="w-full h-7 mt-3 rounded-b-sm opacity-80 shrink-0"
                        style={{
                          background: `linear-gradient(to bottom, transparent, ${stain})`,
                        }}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
            <p className="ck-pencil">
              Each strip holds a pigment and practice from the seven Chitrakatha disciplines.
            </p>
          </div>

          {/* Chosen Strip Spotlight */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedArtForm.id}
                role="tabpanel"
                aria-live="polite"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: MOTION_TIMING.hover, ease: EDITORIAL_EASE }}
                className="ck-stock p-6 md:p-8 space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-5">
                    <div className="aspect-[4/3] overflow-hidden border border-card-edge bg-paper-2">
                      {selectedArtForm.image.url && (
                        <img
                          src={selectedArtForm.image.url}
                          alt={selectedArtForm.image.alt}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                  </div>

                  <div className="md:col-span-7 space-y-3">
                    <p className="ck-pencil num">
                      {selectedArtForm.number} · {selectedArtForm.classification}
                    </p>
                    <h3 className="font-display text-3xl md:text-4xl font-light text-ink">
                      {selectedArtForm.title}
                    </h3>
                    {selectedArtForm.region && (
                      <p className="ck-meta text-ink-2">
                        Origin: {selectedArtForm.region}
                      </p>
                    )}
                    <p className="ck-body text-sm">
                      {selectedArtForm.detailedStory}
                    </p>
                  </div>
                </div>

                <div className="ck-ruled pt-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="border-t-0 space-y-2">
                    <h4 className="ck-meta text-ink">Materials</h4>
                    <ul className="space-y-1 text-sm text-ink-2">
                      {selectedArtForm.materials.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="border-t-0 space-y-2">
                    <h4 className="ck-meta text-ink">Techniques</h4>
                    <ul className="space-y-1 text-sm text-ink-2">
                      {selectedArtForm.techniques.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="ck-ruled pt-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="border-t-0 space-y-1.5">
                    <span className="ck-meta text-ink block">Featured artist</span>
                    {relatedArtists.map((artist) => (
                      <Link
                        key={artist.id}
                        to={`/artists/${artist.slug}`}
                        className="ck-link-slate text-sm block w-fit"
                      >
                        {artist.name}
                        <ArrowUpRight size={13} />
                      </Link>
                    ))}
                  </div>
                  <div className="border-t-0 space-y-1.5">
                    <span className="ck-meta text-ink block">Related works</span>
                    {relatedArtworks.length > 0 ? (
                      relatedArtworks.map((aw) => (
                        <Link
                          key={aw.id}
                          to={`/artworks/${aw.slug}`}
                          className="ck-link-slate text-sm block w-fit"
                        >
                          {aw.title}
                          <ArrowUpRight size={13} />
                        </Link>
                      ))
                    ) : (
                      <a href="#gallery" className="ck-link-slate text-sm w-fit">
                        Explore Stories on Canvas
                        <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-5">
                  <Link
                    to={`/art-forms/${selectedArtForm.slug}`}
                    className="ck-btn whitespace-nowrap"
                  >
                    Read {selectedArtForm.title} essay
                  </Link>
                  <a
                    href="#gallery"
                    className="ck-link-slate text-sm whitespace-nowrap"
                  >
                    Browse artworks in gallery
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* COLLECTION 01: HERITAGE & FOLK EXPRESSIONS */}
        <div className="space-y-8 pt-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-rule pb-4">
            <div>
              <span className="ck-pencil block">Collection 01</span>
              <h3 className="font-display text-3xl font-normal text-ink mt-1">
                Heritage and Folk Expressions
              </h3>
            </div>
            <p className="ck-body text-sm max-w-md">
              Kalamkari narrative textiles, Kutch Lippan Kaam mud and mirror relief, and
              contemporary pointillist Dot Mandala art.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6">
              {heritageCollection[0] && (
                <ArtFormCard
                  artForm={heritageCollection[0]}
                  layoutVariant="featured"
                  isSelected={selectedArtForm.id === heritageCollection[0].id}
                  onSelect={handleSelect}
                />
              )}
            </div>
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8">
              {heritageCollection.slice(1).map((artForm) => (
                <ArtFormCard
                  key={artForm.id}
                  artForm={artForm}
                  layoutVariant="wide"
                  isSelected={selectedArtForm.id === artForm.id}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          </div>
        </div>

        {/* COLLECTION 02: STUDIO FINE ART */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-rule pb-4">
            <div>
              <span className="ck-pencil block">Collection 02</span>
              <h3 className="font-display text-3xl font-normal text-ink mt-1">
                Studio Fine Art
              </h3>
            </div>
            <p className="ck-body text-sm max-w-md">
              Original Canvas Paintings and luminous Soft Pastel Drawings exploring memory,
              architectural quietude, and natural light.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              {studioCollection[0] && (
                <ArtFormCard
                  artForm={studioCollection[0]}
                  layoutVariant="wide"
                  isSelected={selectedArtForm.id === studioCollection[0].id}
                  onSelect={handleSelect}
                />
              )}
            </div>
            <div className="lg:col-span-5">
              {studioCollection[1] && (
                <ArtFormCard
                  artForm={studioCollection[1]}
                  layoutVariant="tall"
                  isSelected={selectedArtForm.id === studioCollection[1].id}
                  onSelect={handleSelect}
                />
              )}
            </div>
          </div>
        </div>

        {/* COLLECTION 03: MURALS & CREATIVE EXPERIENCES */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-rule pb-4">
            <div>
              <span className="ck-pencil block">Collection 03</span>
              <h3 className="font-display text-3xl font-normal text-ink mt-1">
                Murals and Creative Experiences
              </h3>
            </div>
            <p className="ck-body text-sm max-w-md">
              Site-specific hand-painted Wall Paintings and guided DIY Acrylic Painting kits
              that invite hands-on participation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {muralCollection.map((artForm, index) => (
              <div
                key={artForm.id}
                className={index === 0 ? 'lg:col-span-7' : 'lg:col-span-5'}
              >
                <ArtFormCard
                  artForm={artForm}
                  layoutVariant={index === 0 ? 'wide' : 'compact'}
                  isSelected={selectedArtForm.id === artForm.id}
                  onSelect={handleSelect}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
