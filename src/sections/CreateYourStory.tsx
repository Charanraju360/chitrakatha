import React from 'react';
import { ArrowDown } from 'lucide-react';
import { RevealItem, SectionReveal } from '@/components/MotionPrimitives';
import { SectionHeading } from '@/components/SectionHeading';
import { ART_FORMS } from '@/data/artForms';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const COMMISSION_STEPS = [
  {
    number: '01',
    title: 'Share your idea',
    description:
      'Tell us about your inspiration, the room or wall it will live in, colour sensibilities, and your preferred art form.',
  },
  {
    number: '02',
    title: 'Shape the story',
    description:
      'Discuss composition sketches, palette studies, dimensions, and confirmed pricing directly with the artist before any commitment.',
  },
  {
    number: '03',
    title: 'Bring it to life',
    description:
      'The artist handcrafts your piece with quiet care and arranges archival packaging, delivery, or on-site mural completion as agreed.',
  },
] as const;

interface CreateYourStoryProps {
  selectedArtForm?: string;
  onStartCommission?: (artFormTitle: string) => void;
}

/**
 * SECTION 06: CREATE YOUR OWN STORY
 * Atelier cotton card stock steps and expression launcher linking directly into the Contact desk.
 */
export const CreateYourStory: React.FC<CreateYourStoryProps> = ({
  selectedArtForm = ART_FORMS[0].title,
  onStartCommission,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const handleProceedToForm = (artFormTitle: string) => {
    onStartCommission?.(artFormTitle);
    const target = document.getElementById('contact-inquiry') ?? document.getElementById('contact');
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      id="commissions"
      aria-labelledby="commissions-heading"
      className="ck-section bg-paper border-b border-rule"
    >
      <div className="ck-container space-y-14">
        <SectionReveal>
          <div id="commissions-heading">
            <SectionHeading
              roomNumber="06"
              title="Your memory. Your space. Your artwork."
              subtitle="Commission bespoke creations across all seven expressions, from framed Kalamkari adaptations and Lippan Kaam reliefs to hand-painted wall murals and group DIY experiences."
            />
          </div>
        </SectionReveal>

        {/* Three Visual Commission Steps as an ordered list on cotton stock */}
        <SectionReveal stagger>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {COMMISSION_STEPS.map((step) => (
              <RevealItem key={step.number}>
                <li className="h-full ck-stock p-7 space-y-5 flex flex-col justify-between">
                  <div className="flex items-baseline justify-between border-b border-rule pb-3">
                    <span className="font-display text-3xl font-normal text-ink num">
                      {step.number}
                    </span>
                    <span className="ck-pencil">Commission stage</span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-normal text-ink">
                      {step.title}
                    </h3>
                    <p className="ck-body text-sm">
                      {step.description}
                    </p>
                  </div>
                </li>
              </RevealItem>
            ))}
          </ol>
        </SectionReveal>

        {/* Commission Invitation & Quick Expression Launcher */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pt-4">
          <div className="lg:col-span-6 space-y-5">
            <h3 className="font-display text-3xl md:text-4xl font-light text-ink leading-tight">
              Shape a piece rooted in your space and story.
            </h3>
            <p className="ck-body">
              Every custom artwork is shaped collaboratively. Dimensions, materials, timelines,
              and final pricing are confirmed only after reviewing your brief with the artist,
              never automated or fixed blindly.
            </p>
            <blockquote className="border-l border-ink pl-5 py-1 space-y-1.5">
              <p className="font-display text-xl font-light text-ink">
                “Traditions are not just inherited. They are experienced.”
              </p>
              <footer className="ck-meta">
                Available across all 7 Chitrakatha expressions
              </footer>
            </blockquote>
          </div>

          <div className="lg:col-span-6 ck-stock-framed p-8 md:p-10 space-y-6">
            <div className="space-y-2 relative z-10">
              <h4 className="font-display text-2xl font-normal text-ink">
                Choose an expression to begin
              </h4>
              <p className="ck-body text-sm">
                Select any tradition below to prefill the unified curatorial and commission desk
                in the Contact section.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 relative z-10" role="group" aria-label="Commission expressions">
              {ART_FORMS.map((af) => {
                const active = selectedArtForm === af.title;
                return (
                  <button
                    key={af.id}
                    type="button"
                    onClick={() => handleProceedToForm(af.title)}
                    aria-pressed={active}
                    className={`px-3.5 py-2 text-sm rounded-pill border transition-colors cursor-pointer ${
                      active
                        ? 'bg-ink text-paper border-ink'
                        : 'bg-paper text-ink-2 border-rule hover:border-ink hover:text-ink'
                    }`}
                  >
                    {af.number} {af.title}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleProceedToForm(selectedArtForm)}
              className="relative z-10 w-full ck-btn whitespace-nowrap"
            >
              Open inquiry form
              <ArrowDown size={15} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
