import React from 'react';
import { HeritageDivider } from '@/components/HeritageDivider';
import { SectionReveal } from '@/components/MotionPrimitives';
import { ProcessGallery } from '@/components/ProcessGallery';
import { SectionHeading } from '@/components/SectionHeading';
import { CREATION_STAGES } from '@/data/stories';

/**
 * SECTION 05: BEHIND THE CREATION
 * Visual documentary celebrating the raw materials, sketching, clay shaping,
 * pointillist repetition, brushwork, and finishing effort behind every piece.
 */
export const BehindCreation: React.FC = () => {
  return (
    <section
      id="creation"
      aria-labelledby="creation-heading"
      className="ck-section bg-paper-2 border-b border-rule"
    >
      <div className="ck-container space-y-12">
        <SectionReveal>
          <div id="creation-heading">
            <SectionHeading
              roomNumber="05"
              title="Every detail has a story."
              subtitle="Before an artwork enters a room, it lives through hours of preparation: grinding earth, shaping clay, mapping geometry, and laying stroke over stroke."
            />
          </div>
        </SectionReveal>

        <ProcessGallery stages={CREATION_STAGES} />

        <HeritageDivider variant="hairline" />

        <p className="ck-pencil max-w-2xl">
          Documentary study plates above illustrate craft stages across Kalamkari linework,
          Kutch Lippan Kaam relief, Dot Mandala dotting, Canvas brushwork, Pastel layering,
          and guided DIY painting.
        </p>
      </div>
    </section>
  );
};
