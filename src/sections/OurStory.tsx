import React from 'react';
import storyArtisanHandsImg from '@/assets/images/story-artisan-hands.webp';
import { HeritageDivider } from '@/components/HeritageDivider';
import {
  MaskImageReveal,
  RevealItem,
  SectionReveal,
  StaggeredQuote,
} from '@/components/MotionPrimitives';
import { SectionHeading } from '@/components/SectionHeading';
import { BRAND } from '@/data/siteConfig';

/**
 * SECTION 02 — THE STORY BEHIND THE ART ("Why Chitrakatha Exists")
 * Asymmetric two-column museum-editorial narrative with masked artisan photography,
 * staggered pull quote, cultural annotations, and classical Sanskrit epigraph.
 */
export const OurStory: React.FC = () => {
  return (
    <section
      id="our-story"
      aria-labelledby="our-story-heading"
      className="ck-section bg-parchment border-b border-[rgba(173,138,80,0.28)]"
    >
      <div className="ck-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Documentary Artisan Photography with Mask Reveal */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <MaskImageReveal className="border border-[rgba(173,138,80,0.35)] bg-ivory">
              <img
                src={storyArtisanHandsImg}
                alt="Artisan's paint-tinted hands guiding a fine bamboo brush over handmade cotton paper beside earthen clay bowls of natural vermilion, turmeric, terracotta, and indigo pigments"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[3/4] object-cover object-center"
              />
            </MaskImageReveal>

            <div className="flex items-start justify-between gap-4 pt-1">
              <p className="font-sans text-xs text-charcoal leading-relaxed">
                <span className="ck-meta text-madder block mb-1">Archival Plate II</span>
                Hand-ground mineral &amp; botanical pigments on cotton rag (illustrative studio study).
              </p>
              <span className="ck-handwritten text-madder shrink-0">
                “Brush, earth &amp; memory”
              </span>
            </div>
          </div>

          {/* Right Column: Asymmetric Editorial Narrative */}
          <div className="lg:col-span-7 lg:pt-8 space-y-10">
            <SectionReveal>
              <div id="our-story-heading">
                <SectionHeading
                  roomNumber="02"
                  eyebrow="Why Chitrakatha Exists"
                  title="Some stories are written. Others are painted."
                />
              </div>
            </SectionReveal>

            <SectionReveal stagger className="space-y-6 max-w-2xl">
              <RevealItem>
                <p className="ck-body-lead">
                  India’s artistic heritage is a world of stories told through colour, texture,
                  pattern and imagination.
                </p>
              </RevealItem>

              <RevealItem>
                <p className="ck-body">
                  Behind every handmade creation lies a person, a process, a memory and often
                  a tradition passed through generations. Every brushstroke carries the steady
                  patience of the hand that prepared the earth, mixed the pigment, and shaped
                  the line.
                </p>
              </RevealItem>

              <RevealItem>
                <p className="ck-body">
                  Chitrakatha exists to bring these stories closer to the world. It creates a
                  quiet, thoughtful space where traditional craftsmanship and contemporary artistic
                  expression can be discovered, understood, and experienced on their own terms.
                </p>
              </RevealItem>
            </SectionReveal>

            {/* Staggered Editorial Pull Quote */}
            <div className="border-l-2 border-madder pl-6 md:pl-8 py-2 my-2 space-y-3">
              <StaggeredQuote
                lines={[
                  '“Every art has a story.',
                  'Every story has a soul.”',
                ]}
                className="ck-quote-editorial text-indigo-deep"
              />
              <p className="ck-meta text-madder">
                {BRAND.name} · Chitra (Visual Art) + Kathaa (Narrative)
              </p>
            </div>

            {/* Cultural Distinction Annotations */}
            <SectionReveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-ivory/80 border border-ochre/40 p-6 md:p-7">
                <div className="space-y-2">
                  <span className="ck-meta text-madder block">01 · Living Lineages</span>
                  <p className="font-sans text-sm text-charcoal leading-relaxed">
                    Regional craft traditions—such as Andhra Kalamkari textile painting and
                    Kutch Lippan Kaam—are documented with respect for their verified materials
                    and geography.
                  </p>
                </div>
                <div className="space-y-2">
                  <span className="ck-meta text-madder block">02 · Studio Expressions</span>
                  <p className="font-sans text-sm text-charcoal leading-relaxed">
                    Contemporary interpretations, pointillist dot mandalas, studio paintings,
                    and custom murals are clearly presented as modern creative practices.
                  </p>
                </div>
              </div>
            </SectionReveal>

            <HeritageDivider variant="floral" label="Chitrasutra Epigraph" />

            {/* Classical Sanskrit Shloka */}
            <SectionReveal>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
                <div className="md:col-span-7 space-y-1">
                  {BRAND.sanskritVerse.devanagari.map((line) => (
                    <p key={line} className="ck-sanskrit text-indigo-deep">
                      {line}
                    </p>
                  ))}
                  <p className="ck-meta text-madder pt-2">
                    {BRAND.sanskritVerse.attribution}
                  </p>
                </div>
                <div className="md:col-span-5 space-y-1 md:border-l md:border-ochre/50 md:pl-5">
                  {BRAND.sanskritVerse.transliteration.map((line) => (
                    <p
                      key={line}
                      className="font-serif italic text-base md:text-lg text-charcoal leading-relaxed"
                    >
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
