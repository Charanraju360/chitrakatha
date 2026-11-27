import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import heroExhibitionImg from '@/assets/images/hero-kalamkari-linework.jpg';
import { GentleParallax } from '@/components/MotionPrimitives';
import { BRAND, BRAND_MEDIA } from '@/data/siteConfig';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import {
  EDITORIAL_EASE,
  MOTION_TIMING,
  fadeUpVariants,
  heroMaskVariants,
  heroStaggerVariants,
} from '@/lib/motion';

/**
 * SECTION 01 — HERO ("Enter the World of Chitrakatha")
 * Soft cream manuscript canvas featuring the lotus vine artwork prominently,
 * dark Indigo Blue serif display headline, crisp charcoal sans-serif copy,
 * and Madder Crimson / Ochre Yellow highlights.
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
      className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-cream text-charcoal"
    >
      {/* Background Lotus Vine Artwork with Gentle Cream Manuscript Veil */}
      <motion.div
        variants={prefersReducedMotion ? undefined : heroMaskVariants}
        initial={prefersReducedMotion ? false : 'hidden'}
        animate="visible"
        className="absolute inset-0 z-0"
      >
        <GentleParallax distance={42}>
          <img
            src={BRAND_MEDIA.heroBackgroundUrl}
            alt="Traditional Indian Kalamkari ink linework drawing depicting a sacred wedding ceremony beneath an ornate mandapa arch with musicians and ceremonial offerings on textured cotton"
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
        </GentleParallax>

        {/* Warm Cream Manuscript Gradient Veils preserving intricate ink linework */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#FAF6ED]/94 via-[#FAF6ED]/74 to-[#FAF6ED]/12 md:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#FAF6ED]/90 via-[#FAF6ED]/22 to-[#FAF6ED]/50"
        />
      </motion.div>

      {/* Foreground Exhibition Copy */}
      <div className="relative z-10 ck-container pt-36 pb-16 md:pt-44 md:pb-24">
        <motion.div
          variants={prefersReducedMotion ? undefined : heroStaggerVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          animate="visible"
          className="max-w-3xl space-y-6 md:space-y-8"
        >
          {/* Brand & Tagline Cue */}
          <motion.div
            variants={prefersReducedMotion ? undefined : fadeUpVariants}
            className="flex flex-wrap items-center gap-3"
          >
            <span className="ck-meta text-madder font-semibold tracking-[0.22em]">
              Vedika 01 · {BRAND.name}
            </span>
            <span className="h-px w-8 bg-ochre" aria-hidden="true" />
            <span className="ck-meta text-madder/90">{BRAND.tagline}</span>
          </motion.div>

          {/* Main Display Headline in dark Indigo Blue serif */}
          <motion.h1
            variants={prefersReducedMotion ? undefined : fadeUpVariants}
            className="ck-heading-hero text-indigo-deep"
          >
            Every artwork
            <span className="block italic font-normal text-indigo">
              carries a story.
            </span>
          </motion.h1>

          {/* Supporting Narrative Copy in crisp charcoal sans-serif */}
          <motion.p
            variants={prefersReducedMotion ? undefined : fadeUpVariants}
            className="font-sans font-normal text-base sm:text-lg md:text-xl leading-relaxed text-charcoal max-w-xl"
          >
            Journey through India’s artistic traditions, discover the hands behind the
            creations and experience the stories that live within every stroke.
          </motion.p>

          {/* Two Editorial CTAs highlighted with Madder Crimson & Ochre Yellow */}
          <motion.div
            variants={prefersReducedMotion ? undefined : fadeUpVariants}
            className="flex flex-wrap items-center gap-5 sm:gap-6 pt-2"
          >
            <a
              href="#our-story"
              onClick={(e) => scrollToSection(e, 'our-story')}
              className="inline-flex items-center gap-3 bg-madder text-[#FAF6ED] px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-madder-dark transition-colors duration-300 shadow-sm"
            >
              Explore the Stories
              <ArrowRight size={15} strokeWidth={1.6} />
            </a>

            <a
              href="#gallery"
              onClick={(e) => scrollToSection(e, 'gallery')}
              className="inline-flex items-center gap-2.5 bg-ochre text-charcoal px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-ochre-dark hover:text-[#FAF6ED] transition-colors duration-300 shadow-sm"
            >
              Discover the Artists
              <ArrowUpRight size={15} strokeWidth={1.6} />
            </a>
          </motion.div>
        </motion.div>

        {/* Bottom Exhibition Metadata & Scroll Indicator */}
        <div className="mt-14 md:mt-20 pt-6 border-t border-ochre/45 flex items-center justify-between gap-4">
          <p className="ck-meta text-charcoal/80 hidden sm:block">
            Illustrative Exhibition Plate · Hand-Drawn Kalamkari Ink Linework on Cotton
          </p>

          <a
            href="#our-story"
            onClick={(e) => scrollToSection(e, 'our-story')}
            aria-label="Scroll to Section 02: The Story Behind the Art"
            className="group inline-flex items-center gap-3 text-madder hover:text-indigo-deep transition-colors ml-auto"
          >
            <span className="ck-meta text-[11px]">Scroll to Enter</span>
            <motion.span
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [0, 5, 0] }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: 2.2,
                      repeat: Infinity,
                      ease: EDITORIAL_EASE,
                    }
              }
              className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-madder/60 bg-cream/80 group-hover:border-ochre group-hover:bg-ochre group-hover:text-charcoal transition-colors"
            >
              <ArrowDown size={13} strokeWidth={1.5} />
            </motion.span>
          </a>
        </div>
      </div>

      {/* Subtle Bottom Hairline */}
      <motion.div
        initial={prefersReducedMotion ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: MOTION_TIMING.hero, ease: EDITORIAL_EASE }}
        className="relative z-10 h-px w-full bg-ochre/70 origin-left"
        aria-hidden="true"
      />
    </section>
  );
};
