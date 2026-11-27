import React, { useState } from 'react';
import { CheckCircle2, Instagram, Mail, MessageCircle } from 'lucide-react';
import { InquiryForm, type InquiryMode } from '@/components/InquiryForm';
import { SectionReveal } from '@/components/MotionPrimitives';
import { SectionHeading } from '@/components/SectionHeading';
import { ART_FORMS } from '@/data/artForms';
import { SITE_CONTACT } from '@/data/siteConfig';
import { buildWhatsAppInquiryUrl } from '@/lib/whatsapp';

interface ContactProps {
  inquiryMode?: InquiryMode;
  onInquiryModeChange?: (mode: InquiryMode) => void;
  commissionArtForm?: string;
  onCommissionArtFormChange?: (artForm: string) => void;
}

/**
 * SECTION 07 — CONTACT ("Every Story Begins With a Conversation.")
 * Light ivory unified desk panels with Madder Crimson accent lines,
 * dark Indigo Blue serif headings, crisp charcoal sans-serif copy,
 * and the consolidated Inquiry Form.
 */
export const Contact: React.FC<ContactProps> = ({
  inquiryMode,
  onInquiryModeChange,
  commissionArtForm = ART_FORMS[0].title,
  onCommissionArtFormChange,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [newsletterError, setNewsletterError] = useState<string | null>(null);

  const whatsappUrl = buildWhatsAppInquiryUrl({ type: 'general' });

  const handleNewsletter = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newsletterEmail.includes('@') || newsletterEmail.trim().length < 5) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError(null);
    setNewsletterDone(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="ck-section bg-cream"
    >
      <div className="ck-container space-y-14">
        <SectionReveal>
          <div id="contact-heading">
            <SectionHeading
              roomNumber="07"
              eyebrow="Contact"
              title="Every Story Begins With a Conversation."
              subtitle="Whether you are drawn to an artwork, curious about an artistic tradition, or considering a bespoke commission for your space, reach us through one unified desk below."
            />
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Unified Desk Information on soft ivory with Madder Crimson accent lines */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-ivory/85 text-charcoal border border-ochre/45 border-t-4 border-t-madder p-7 space-y-6">
              <div className="flex items-center justify-between gap-3 border-b border-madder/60 pb-3">
                <span className="ck-meta text-madder">Unified Desk Channels</span>
                <span className="h-px w-10 bg-madder" aria-hidden="true" />
              </div>

              <div className="space-y-5 text-sm divide-y divide-madder/35">
                <div className="flex items-start gap-3.5 pt-1">
                  <Mail size={17} className="text-madder shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <p className="ck-meta text-[10px] text-madder">Email Placeholder</p>
                    <a
                      href={`mailto:${SITE_CONTACT.emailPlaceholder}`}
                      className="ck-link-editorial text-charcoal hover:text-madder mt-0.5"
                    >
                      {SITE_CONTACT.emailPlaceholder}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4">
                  <MessageCircle
                    size={17}
                    className="text-madder shrink-0 mt-0.5"
                    strokeWidth={1.6}
                  />
                  <div>
                    <p className="ck-meta text-[10px] text-madder">WhatsApp Business</p>
                    {whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ck-link-editorial text-charcoal hover:text-madder mt-0.5"
                      >
                        Message Studio on WhatsApp
                      </a>
                    ) : (
                      <p className="font-sans text-xs text-charcoal mt-0.5">
                        {SITE_CONTACT.whatsappDisplayPlaceholder}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4">
                  <Instagram
                    size={17}
                    className="text-madder shrink-0 mt-0.5"
                    strokeWidth={1.6}
                  />
                  <div>
                    <p className="ck-meta text-[10px] text-madder">Instagram Placeholder</p>
                    <a
                      href={SITE_CONTACT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ck-link-editorial text-charcoal hover:text-madder mt-0.5"
                    >
                      {SITE_CONTACT.instagramHandlePlaceholder}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quiet Exhibition Dispatch / Newsletter */}
            <div className="bg-ivory/85 text-charcoal border border-ochre/45 border-t-4 border-t-madder p-7 space-y-4">
              <div className="flex items-center justify-between gap-3 border-b border-madder/60 pb-3">
                <span className="ck-meta text-madder">Exhibition Notes</span>
                <span className="h-px w-8 bg-madder" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl text-indigo-deep">
                Receive Seasonal Stories &amp; New Works
              </h3>
              <p className="font-sans text-xs text-charcoal leading-relaxed">
                Occasional letters introducing newly documented crafts, artist reflections,
                and workshop announcements.
              </p>

              {newsletterDone ? (
                <div role="status" className="flex items-center gap-2 text-xs text-madder pt-1">
                  <CheckCircle2 size={15} />
                  <span>
                    Saved {newsletterEmail} locally (connect mailing provider for production dispatch).
                  </span>
                </div>
              ) : (
                <form onSubmit={handleNewsletter} className="space-y-3" noValidate>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <label className="sr-only" htmlFor="newsletter-email">
                      Email address for exhibition updates
                    </label>
                    <input
                      id="newsletter-email"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="flex-1 bg-cream border border-indigo/40 px-3.5 py-2.5 text-sm text-charcoal placeholder:text-charcoal/50 focus:border-madder focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="bg-ochre text-charcoal px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-madder hover:text-[#FAF6ED] transition-colors shrink-0"
                    >
                      Subscribe
                    </button>
                  </div>
                  {newsletterError && (
                    <p role="alert" className="text-xs text-madder font-medium">
                      {newsletterError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Right: Single Unified Curatorial & Commission Inquiry Form */}
          <div id="contact-inquiry" className="lg:col-span-7 scroll-mt-24">
            <InquiryForm
              contextType="general"
              allowInquiryMode
              selectedMode={inquiryMode}
              onModeChange={onInquiryModeChange}
              preselectedArtForm={commissionArtForm}
              onArtFormChange={onCommissionArtFormChange}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
