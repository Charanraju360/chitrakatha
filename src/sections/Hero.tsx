import React from 'react';
import { motion } from 'motion/react';
import heroExhibitionImg from '@/assets/images/hero-kalamkari-linework.jpg';
import { BRAND_MEDIA } from '@/data/siteConfig';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { fadeUpVariants, heroStaggerVariants } from '@/lib/motion';

/**
 * SECTION 01: HERO
 * Atelier Stage/Ledge composition: Sentient 300 display head on the left,
 * matted Kalamkari ink linework print on cotton stock on the right,
 * all visible above the fold at 1280x800 and 1440x900.
 */
export const Hero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const scrollToSection = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(id);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      window.history.replaceState(null, '', `/#${id}`);
    }
  };

  return (
    <section
      id="home"
      aria-label="Enter the World of Chitrakatha"
      className="relative min-h-[min(100svh,56rem)] flex items-center pt-24 pb-12 md:pt-28 md:pb-16 border-b border-rule"
    >
      <div className="ck-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Display Head, One Lead Sentence, Two Atelier Controls */}
          <motion.div
            variants={prefersReducedMotion ? undefined : heroStaggerVariants}
            initial={prefersReducedMotion ? false : 'hidden'}
            animate="visible"
            className="lg:col-span-6 space-y-6"
          >
            <motion.h1
              variants={prefersReducedMotion ? undefined : fadeUpVariants}
              className="ck-heading-hero text-ink"
            >
              Every artwork carries a story.
            </motion.h1>

            <motion.p
              variants={prefersReducedMotion ? undefined : fadeUpVariants}
              className="ck-body-lead text-ink-2 max-w-lg"
            >
              Journey through India’s living art traditions, the hands behind them, and the stories within every stroke.
            </motion.p>

            <motion.div
              variants={prefersReducedMotion ? undefined : fadeUpVariants}
              className="flex flex-wrap items-center gap-6 pt-2"
            >
              <a
                href="#our-story"
                onClick={(e) => scrollToSection(e, 'our-story')}
                className="ck-btn whitespace-nowrap"
              >
                Explore the stories
              </a>

              <a
                href="#gallery"
                onClick={(e) => scrollToSection(e, 'gallery')}
                className="ck-link-slate text-sm font-medium whitespace-nowrap"
              >
                Discover the artists
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Matted Exhibition Print on Cotton Stock */}
          <motion.div
            variants={prefersReducedMotion ? undefined : fadeUpVariants}
            initial={prefersReducedMotion ? false : 'hidden'}
            animate="visible"
            className="lg:col-span-6"
          >
            <figure className="ck-mat">
              <div className="aspect-[4/3] overflow-hidden bg-paper-2 border border-card-edge">
                <img
                  src={BRAND_MEDIA.heroBackgroundUrl}
                  alt="Traditional Indian Kalamkari ink linework drawing depicting a sacred wedding ceremony beneath an ornate mandapa arch on cotton"
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    if (e.currentTarget.src !== heroExhibitionImg) {
                      e.currentTarget.src = heroExhibitionImg;
                    }
                  }}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4 ck-pencil">
                <span>Plate 01, Kalamkari ink linework on cotton</span>
                <span>Chitrakatha archive</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
