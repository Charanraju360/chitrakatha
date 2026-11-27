import React from 'react';
import { HeritageDivider } from '@/components/HeritageDivider';
import { SectionReveal } from '@/components/MotionPrimitives';
import { ProcessGallery } from '@/components/ProcessGallery';
import { SectionHeading } from '@/components/SectionHeading';
import { CREATION_STAGES } from '@/data/stories';

/**
 * SECTION 05 — BEHIND THE CREATION ("Every Detail Has a Story.")
 * Visual documentary celebrating the raw materials, sketching, clay shaping,
 * pointillist repetition, brushwork, and finishing effort behind every piece.
 */
export const BehindCreation: React.FC = () => {
  return (
    <section
      id="creation"
      aria-labelledby="creation-heading"
      className="ck-section bg-parchment border-b border-[rgba(173,138,80,0.28)]"
    >
      <div className="ck-container space-y-12">
        <SectionReveal>
          <div id="creation-heading">
            <SectionHeading
              roomNumber="05"
              eyebrow="Behind the Creation"
              title="Every Detail Has a Story."
              subtitle="Before an artwork enters a room, it lives through hours of preparation—grinding earth, shaping clay, mapping geometry, and laying stroke over stroke."
            />
          </div>
        </SectionReveal>

        <ProcessGallery stages={CREATION_STAGES} />

        <HeritageDivider variant="hairline" />

        <p className="font-sans text-xs text-charcoal/85 text-center max-w-2xl mx-auto">
          Documentary study plates above illustrate craft stages across Kalamkari linework,
          Kutch Lippan Kaam relief, Dot Mandala dotting, Canvas brushwork, Pastel layering,
          and guided DIY painting.
        </p>
      </div>
    </section>
  );
};
