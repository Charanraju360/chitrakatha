import React from 'react';
import { ArrowDown } from 'lucide-react';
import { HeritageDivider } from '@/components/HeritageDivider';
import { RevealItem, SectionReveal } from '@/components/MotionPrimitives';
import { SectionHeading } from '@/components/SectionHeading';
import { ART_FORMS } from '@/data/artForms';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const COMMISSION_STEPS = [
  {
    number: '01',
    title: 'Share Your Idea',
    description:
      'Tell us about your inspiration, the room or wall it will live in, colour sensibilities, and your preferred art form.',
  },
  {
    number: '02',
    title: 'Shape the Story',
    description:
      'Discuss composition sketches, palette studies, dimensions, and confirmed pricing directly with the artist before any commitment.',
  },
  {
    number: '03',
    title: 'Bring It to Life',
    description:
      'The artist handcrafts your piece with quiet care and arranges archival packaging, delivery, or on-site mural completion as agreed.',
  },
] as const;

interface CreateYourStoryProps {
  selectedArtForm?: string;
  onStartCommission?: (artFormTitle: string) => void;
}

/**
 * SECTION 06 — CREATE YOUR OWN STORY ("Your Memory. Your Space. Your Artwork.")
 * Cream & Ivory gallery room guiding visitors through the 3-step custom commission
 * process and linking directly into the unified Contact & Commission Desk.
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
      className="ck-section bg-ivory border-b border-ochre/35"
    >
      <div className="ck-container space-y-14">
        <SectionReveal>
          <div id="commissions-heading">
            <SectionHeading
              roomNumber="06"
              eyebrow="Create Your Own Story"
              title="Your Memory. Your Space. Your Artwork."
              subtitle="Commission bespoke creations across all seven expressions—from framed Kalamkari adaptations and Lippan Kaam reliefs to hand-painted wall murals and group DIY experiences."
            />
          </div>
        </SectionReveal>

        {/* Three Visual Commission Steps */}
        <SectionReveal stagger className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {COMMISSION_STEPS.map((step) => (
            <RevealItem key={step.number}>
              <article className="h-full bg-cream border border-ochre/40 border-t-2 border-t-madder p-7 space-y-4 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-4xl text-madder">{step.number}</span>
                  <span className="h-px w-10 bg-madder/60" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl md:text-3xl text-indigo-deep">
                    {step.title}
                  </h3>
                  <p className="font-sans text-sm text-charcoal leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </article>
            </RevealItem>
          ))}
        </SectionReveal>

        <HeritageDivider variant="floral" label="Commission Dialogue" />

        {/* Commission Invitation & Quick Expression Launcher */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="ck-meta text-madder block">Begin a Dialogue</span>
            <h3 className="font-serif text-3xl md:text-4xl text-indigo-deep leading-tight">
              Shape a piece rooted in your space and story.
            </h3>
            <p className="ck-body">
              Every custom artwork is shaped collaboratively. Dimensions, materials, timelines,
              and final pricing are confirmed only after reviewing your brief with the artist—never
              automated or fixed blindly.
            </p>
            <div className="border-l-2 border-madder pl-5 py-1 space-y-1.5">
              <p className="font-serif italic text-xl text-indigo-deep">
                “Traditions are not just inherited. They are experienced.”
              </p>
              <p className="ck-meta text-[10px] text-madder font-semibold">
                Available across all 7 Chitrakatha expressions
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 bg-cream border border-ochre/45 border-t-4 border-t-madder p-6 md:p-9 space-y-6">
            <div className="space-y-2">
              <span className="ck-meta text-madder font-semibold block">
                Choose an Expression to Begin
              </span>
              <p className="font-sans text-sm text-charcoal leading-relaxed">
                Select any tradition below to prefill the unified curatorial &amp; commission desk
                in the Contact section—no duplicate forms needed.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Commission expressions">
              {ART_FORMS.map((af) => {
                const active = selectedArtForm === af.title;
                return (
                  <button
                    key={af.id}
                    type="button"
                    onClick={() => handleProceedToForm(af.title)}
                    aria-pressed={active}
                    className={`px-3.5 py-2 text-xs font-medium border transition-colors ${
                      active
                        ? 'bg-ochre text-charcoal border-ochre-dark font-semibold'
                        : 'bg-ivory/80 text-charcoal border-ochre/45 hover:border-madder hover:text-madder'
                    }`}
                  >
                    {af.number} · {af.title}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleProceedToForm(selectedArtForm)}
              className="w-full inline-flex items-center justify-center gap-2.5 bg-madder text-[#FAF6ED] px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-madder-dark transition-colors"
            >
              Open Unified Inquiry Form
              <ArrowDown size={14} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
