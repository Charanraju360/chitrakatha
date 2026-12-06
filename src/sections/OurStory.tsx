import React from 'react';
import storyArtisanHandsImg from '@/assets/images/story-artisan-hands.webp';
import {
  MaskImageReveal,
  RevealItem,
  SectionReveal,
} from '@/components/MotionPrimitives';
import { SectionHeading } from '@/components/SectionHeading';
import { BRAND } from '@/data/siteConfig';

/**
 * SECTION 02: THE STORY BEHIND THE ART
 * Atelier editorial split: sticky matted artisan study on the left,
 * Sentient 300 head, slate drop cap, ruled lineage notes, and Chitrasutra verse on the right.
 */
export const OurStory: React.FC = () => {
  return (
    <section
      id="our-story"
      aria-labelledby="our-story-heading"
      className="ck-section bg-paper border-b border-rule"
    >
      <div className="ck-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Matted Documentary Artisan Print */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <figure className="ck-mat">
              <MaskImageReveal className="border border-card-edge bg-paper-2">
                <img
                  src={storyArtisanHandsImg}
                  alt="Artisan hands guiding a fine bamboo brush over handmade cotton paper beside clay bowls of natural pigments"
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[3/4] object-cover object-center"
                />
              </MaskImageReveal>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4 ck-pencil">
                <span>Plate 02, hand-ground mineral and botanical pigments</span>
                <span>Studio study</span>
              </figcaption>
            </figure>
          </div>

          {/* Right Column: Editorial Narrative */}
          <div className="lg:col-span-7 space-y-10">
            <SectionReveal>
              <div id="our-story-heading">
                <SectionHeading
                  roomNumber="02"
                  title="Some stories are written. Others are painted."
                />
              </div>
            </SectionReveal>

            <SectionReveal stagger className="space-y-6 max-w-2xl">
              <RevealItem>
                <p className="ck-body-lead ck-dropcap">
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

            {/* Statement Pull Quote */}
            <blockquote className="border-l border-ink pl-6 md:pl-8 py-1 space-y-2">
              <p className="ck-quote-editorial text-ink">
                “Every art has a story. Every story has a soul.”
              </p>
              <footer className="ck-meta">
                {BRAND.name}, Chitra (visual art) and Kathaa (narrative)
              </footer>
            </blockquote>

            {/* Cultural Distinction Annotations (Ruled) */}
            <SectionReveal>
              <div className="ck-ruled pt-6 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="border-t-0 space-y-2">
                  <h3 className="font-display text-xl text-ink font-normal">
                    Living lineages
                  </h3>
                  <p className="ck-body text-sm">
                    Regional craft traditions, including Andhra Kalamkari textile painting and
                    Kutch Lippan Kaam, are documented with respect for their verified materials
                    and geography.
                  </p>
                </div>
                <div className="border-t-0 space-y-2">
                  <h3 className="font-display text-xl text-ink font-normal">
                    Studio expressions
                  </h3>
                  <p className="ck-body text-sm">
                    Contemporary interpretations, pointillist dot mandalas, studio paintings,
                    and custom murals are clearly presented as modern creative practices.
                  </p>
                </div>
              </div>
            </SectionReveal>

            {/* Classical Sanskrit Shloka */}
            <SectionReveal>
              <div className="ck-stock p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-7 space-y-1.5">
                  {BRAND.sanskritVerse.devanagari.map((line) => (
                    <p key={line} className="ck-sanskrit text-ink">
                      {line}
                    </p>
                  ))}
                  <p className="ck-pencil pt-2">
                    {BRAND.sanskritVerse.attribution}
                  </p>
                </div>
                <div className="md:col-span-5 space-y-1 md:border-l md:border-rule md:pl-6">
                  {BRAND.sanskritVerse.transliteration.map((line) => (
                    <p
                      key={line}
                      className="font-body text-sm text-ink-2 leading-relaxed"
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
