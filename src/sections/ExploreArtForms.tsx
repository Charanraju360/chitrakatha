import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Sparkles, X } from 'lucide-react';
import { ArtFormCard } from '@/components/ArtFormCard';
import { HeritageDivider } from '@/components/HeritageDivider';
import { SectionReveal } from '@/components/MotionPrimitives';
import { SectionHeading } from '@/components/SectionHeading';
import { ART_FORMS } from '@/data/artForms';
import { ARTISTS } from '@/data/artists';
import { ARTWORKS } from '@/data/artworks';
import type { ArtForm } from '@/data/types';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { EDITORIAL_EASE, MOTION_TIMING } from '@/lib/motion';

/**
 * SECTION 03 — EXPLORE THE ART FORMS ("Seven Expressions. Countless Stories.")
 * Three visually distinct editorial collections with asymmetric grids
 * and an interactive expanded detail exhibition view.
 */
export const ExploreArtForms: React.FC = () => {
  const [selectedArtForm, setSelectedArtForm] = useState<ArtForm>(ART_FORMS[0]);
  const [drawerExpanded, setDrawerExpanded] = useState<boolean>(true);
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
    setDrawerExpanded(true);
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
      className="ck-section bg-ivory/45 border-b border-[rgba(173,138,80,0.28)]"
    >
      <div className="ck-container space-y-16 md:space-y-20">
        <SectionReveal>
          <div id="art-forms-heading">
            <SectionHeading
              roomNumber="03"
              eyebrow="Explore the Art Forms"
              title="Seven Expressions. Countless Stories."
              subtitle="Organized across three curatorial collections, distinguishing verified regional craft lineages from contemporary studio and spatial practices."
            />
          </div>
        </SectionReveal>

        {/* COLLECTION 01 — HERITAGE & FOLK EXPRESSIONS */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-ochre/40 pb-4">
            <div>
              <span className="ck-meta text-madder block">Collection 01</span>
              <h3 className="font-serif text-3xl md:text-4xl text-indigo-deep mt-1">
                Heritage &amp; Folk Expressions
              </h3>
            </div>
            <p className="font-sans text-sm text-charcoal max-w-md">
              Kalamkari narrative textiles, Kutch Lippan Kaam mud-and-mirror relief, and
              contemporary pointillist Dot Mandala art.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6">
              {heritageCollection[0] && (
                <ArtFormCard
                  artForm={heritageCollection[0]}
                  layoutVariant="featured"
                  isSelected={drawerExpanded && selectedArtForm.id === heritageCollection[0].id}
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
                  isSelected={drawerExpanded && selectedArtForm.id === artForm.id}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          </div>
        </div>

        {/* EXPANDED ART-FORM CURATORIAL DETAIL PANEL */}
        <AnimatePresence mode="wait">
          {drawerExpanded && (
            <motion.div
              key={selectedArtForm.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: MOTION_TIMING.hover, ease: EDITORIAL_EASE }}
              aria-live="polite"
              className="border border-brass/50 bg-parchment p-6 md:p-10 space-y-8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ochre/35 pb-6">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="ck-meta text-madder font-semibold">
                      Curatorial Spotlight · {selectedArtForm.number}
                    </span>
                    <span className="h-px w-6 bg-ochre/70" aria-hidden="true" />
                    <span className="ck-meta text-madder/90">
                      {selectedArtForm.classification}
                    </span>
                  </div>
                  <h4 className="font-serif text-3xl md:text-5xl text-indigo-deep">
                    {selectedArtForm.title}
                  </h4>
                  {selectedArtForm.region && (
                    <p className="text-xs uppercase tracking-[0.16em] text-madder font-medium">
                      Cultural Geography: {selectedArtForm.region}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setDrawerExpanded(false)}
                  aria-label="Collapse spotlight details"
                  className="p-2 border border-ochre/60 bg-ivory text-madder hover:bg-madder hover:text-[#FAF6ED] transition-colors"
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5">
                  <div className="aspect-[4/3] overflow-hidden border border-ochre/45 bg-ivory">
                    {selectedArtForm.image.url && (
                      <img
                        src={selectedArtForm.image.url}
                        alt={selectedArtForm.image.alt}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                </div>

                <div className="lg:col-span-7 space-y-6">
                  {/* Light cream/ivory story context card with crisp charcoal sans-serif text */}
                  <div className="bg-ivory/85 border border-ochre/40 border-l-4 border-l-madder p-6 md:p-7 space-y-3">
                    <h5 className="ck-meta text-madder">Story &amp; Cultural Context</h5>
                    <p className="font-sans text-base md:text-[17px] leading-relaxed text-charcoal">
                      {selectedArtForm.detailedStory}
                    </p>
                    <p className="font-sans text-sm text-charcoal/85 leading-relaxed">
                      {selectedArtForm.culturalContext}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
                    <div className="bg-ivory/75 p-5 border border-ochre/35">
                      <h6 className="ck-meta text-madder mb-2.5">Materials</h6>
                      <ul className="space-y-1.5 font-sans text-sm text-charcoal">
                        {selectedArtForm.materials.map((m) => (
                          <li key={m}>• {m}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="bg-ivory/75 p-5 border border-ochre/35">
                      <h6 className="ck-meta text-madder mb-2.5">Techniques</h6>
                      <ul className="space-y-1.5 font-sans text-sm text-charcoal">
                        {selectedArtForm.techniques.map((t) => (
                          <li key={t}>• {t}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Featured Artists & Related Artworks */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-3 border-t border-ochre/30">
                    <div>
                      <span className="ck-meta text-madder block mb-2">
                        Featured Artist Attribution
                      </span>
                      <div className="space-y-1.5">
                        {relatedArtists.map((artist) => (
                          <Link
                            key={artist.id}
                            to={`/artists/${artist.slug}`}
                            className="ck-link-editorial text-sm text-indigo hover:text-madder block"
                          >
                            {artist.name}
                            <ArrowUpRight size={13} />
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="ck-meta text-madder block mb-2">
                        Related Exhibition Works
                      </span>
                      <div className="space-y-1.5">
                        {relatedArtworks.length > 0 ? (
                          relatedArtworks.map((aw) => (
                            <Link
                              key={aw.id}
                              to={`/artworks/${aw.slug}`}
                              className="ck-link-editorial text-sm text-indigo hover:text-madder block"
                            >
                              {aw.title}
                              <ArrowUpRight size={13} />
                            </Link>
                          ))
                        ) : (
                          <a
                            href="#gallery"
                            className="ck-link-editorial text-sm text-indigo hover:text-madder"
                          >
                            Explore Stories on Canvas
                            <ArrowUpRight size={13} />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-5">
                    <Link
                      to={`/art-forms/${selectedArtForm.slug}`}
                      className="inline-flex items-center gap-2 bg-madder text-[#FAF6ED] px-6 py-3 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-madder-dark transition-colors"
                    >
                      <Sparkles size={14} />
                      Open Full {selectedArtForm.title} Essay
                    </Link>
                    <a
                      href="#gallery"
                      className="inline-flex items-center gap-2 bg-ochre text-charcoal px-5 py-3 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-ochre-dark hover:text-[#FAF6ED] transition-colors"
                    >
                      Browse Artworks in Gallery
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* COLLECTION 02 — STUDIO FINE ART */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-ochre/35 pb-4">
            <div>
              <span className="ck-meta text-madder block">Collection 02</span>
              <h3 className="font-serif text-3xl md:text-4xl text-indigo-deep mt-1">
                Studio Fine Art
              </h3>
            </div>
            <p className="font-sans text-sm text-charcoal max-w-md">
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
                  isSelected={drawerExpanded && selectedArtForm.id === studioCollection[0].id}
                  onSelect={handleSelect}
                />
              )}
            </div>
            <div className="lg:col-span-5">
              {studioCollection[1] && (
                <ArtFormCard
                  artForm={studioCollection[1]}
                  layoutVariant="tall"
                  isSelected={drawerExpanded && selectedArtForm.id === studioCollection[1].id}
                  onSelect={handleSelect}
                />
              )}
            </div>
          </div>
        </div>

        <HeritageDivider variant="floral" />

        {/* COLLECTION 03 — MURALS & CREATIVE EXPERIENCES */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-ochre/35 pb-4">
            <div>
              <span className="ck-meta text-madder block">Collection 03</span>
              <h3 className="font-serif text-3xl md:text-4xl text-indigo-deep mt-1">
                Murals &amp; Creative Experiences
              </h3>
            </div>
            <p className="font-sans text-sm text-charcoal max-w-md">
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
                  isSelected={drawerExpanded && selectedArtForm.id === artForm.id}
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
