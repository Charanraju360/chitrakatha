import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { IllustrativePlaceholder } from '@/components/IllustrativePlaceholder';
import type { CreationStage } from '@/data/types';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { EDITORIAL_EASE, MOTION_TIMING } from '@/lib/motion';

interface ProcessGalleryProps {
  stages: CreationStage[];
}

/**
 * Visual documentary process gallery on warm cream and ivory surfaces,
 * featuring dark Indigo Blue serif titles, Madder Crimson stage cues,
 * crisp charcoal sans-serif copy, and horizontal-only rail navigation.
 */
export const ProcessGallery: React.FC<ProcessGalleryProps> = ({ stages }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const railRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const currentStage = stages[activeIndex] ?? stages[0];
  const progressRatio = stages.length > 0 ? (activeIndex + 1) / stages.length : 0;

  const selectStage = (index: number) => {
    const clamped = Math.max(0, Math.min(index, stages.length - 1));
    setActiveIndex(clamped);

    const rail = railRef.current;
    const targetCard = rail?.children[clamped] as HTMLElement | undefined;
    if (rail && targetCard) {
      const targetLeft =
        targetCard.offsetLeft - (rail.clientWidth - targetCard.clientWidth) / 2;
      rail.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  if (!currentStage) return null;

  return (
    <div className="space-y-10" style={{ overflowAnchor: 'none' }}>
      {/* Full-Width Documentary Spotlight on soft ivory manuscript surface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start border border-ochre/45 bg-ivory/80 p-5 md:p-8 text-charcoal">
        <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden border border-ochre/40 bg-ivory">
          <motion.div
            key={currentStage.number}
            initial={prefersReducedMotion ? false : { opacity: 0.35, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: MOTION_TIMING.text, ease: EDITORIAL_EASE }}
            className="absolute inset-0 w-full h-full"
          >
            {currentStage.image.url ? (
              <img
                src={currentStage.image.url}
                alt={currentStage.image.alt}
                className="w-full h-full object-cover"
              />
            ) : (
              <IllustrativePlaceholder
                label={`${currentStage.number} · ${currentStage.title}`}
                caption={currentStage.image.alt}
                aspectClass="aspect-[16/10]"
              />
            )}
          </motion.div>

          <div className="pointer-events-none absolute top-3.5 left-3.5 bg-cream/95 border border-ochre/65 px-3 py-1 font-sans">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-madder">
              Stage {currentStage.number} · {currentStage.artForm}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between gap-4 border-b border-ochre/35 pb-3">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-madder">
              Stage {currentStage.number} / 0{stages.length}
            </span>
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-madder">
              {currentStage.artForm}
            </span>
          </div>

          <div className="min-h-[20rem] sm:min-h-[22rem] flex flex-col justify-start">
            <motion.div
              key={`copy-${currentStage.number}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_TIMING.hover, ease: EDITORIAL_EASE }}
              className="space-y-4"
            >
              <h3 className="font-serif text-3xl md:text-4xl text-indigo-deep leading-tight">
                {currentStage.title}
              </h3>

              <p className="font-sans text-base leading-relaxed text-charcoal">
                {currentStage.description}
              </p>

              <p className="ck-handwritten text-madder">
                “{currentStage.artistNote}”
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {currentStage.materials.map((mat) => (
                  <span
                    key={mat}
                    className="font-sans text-[11px] px-2.5 py-1 bg-cream border border-ochre/45 text-charcoal"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Controls + Subtle Progress Bar */}
          <div className="pt-3 space-y-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => selectStage(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous creation stage"
                  className="inline-flex items-center justify-center w-11 h-11 border border-ochre/70 bg-cream text-madder hover:bg-madder hover:text-[#FAF6ED] hover:border-madder disabled:opacity-35 disabled:pointer-events-none transition-colors"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => selectStage(activeIndex + 1)}
                  disabled={activeIndex === stages.length - 1}
                  aria-label="Next creation stage"
                  className="inline-flex items-center justify-center w-11 h-11 border border-ochre/70 bg-cream text-madder hover:bg-madder hover:text-[#FAF6ED] hover:border-madder disabled:opacity-35 disabled:pointer-events-none transition-colors"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
              <span className="font-sans text-[10px] uppercase tracking-[0.16em] text-charcoal/80">
                Swipe or select stage below
              </span>
            </div>

            <div className="h-[2px] w-full bg-ochre/25 overflow-hidden" aria-hidden="true">
              <div
                className="h-full bg-madder origin-left transition-transform duration-400 ease-out"
                style={{ transform: `scaleX(${progressRatio})` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Swipeable Image Sequence */}
      <div
        ref={railRef}
        role="region"
        aria-label="Horizontal creation stage sequence"
        className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
      >
        {stages.map((stage, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={stage.number}
              type="button"
              onClick={() => selectStage(idx)}
              aria-pressed={active}
              className={`group snap-start shrink-0 w-[76vw] sm:w-[44vw] md:w-[30vw] lg:w-[22vw] text-left border transition-colors ${
                active
                  ? 'border-madder bg-ivory text-charcoal'
                  : 'border-ochre/40 bg-cream text-charcoal hover:border-madder/60'
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
                {stage.image.url ? (
                  <img
                    src={stage.image.url}
                    alt={stage.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover ck-image-zoom"
                  />
                ) : (
                  <IllustrativePlaceholder
                    label={stage.title}
                    caption={stage.artForm}
                    aspectClass="aspect-[4/3]"
                  />
                )}
              </div>
              <div className="p-4 space-y-1.5">
                <div className="flex items-center justify-between font-sans">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-madder">
                    Stage {stage.number}
                  </span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-madder/90">
                    {stage.artForm}
                  </span>
                </div>
                <p className="font-serif text-xl text-indigo-deep leading-snug">
                  {stage.title}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
