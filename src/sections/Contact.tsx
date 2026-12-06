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
 * SECTION 07: CONTACT
 * Atelier letterpress desk channels, ruled exhibition notes subscription,
 * and the consolidated Inquiry Form on cotton card stock.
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
      className="ck-section bg-paper-2"
    >
      <div className="ck-container space-y-14">
        <SectionReveal>
          <div id="contact-heading">
            <SectionHeading
              roomNumber="07"
              title="Every story begins with a conversation."
              subtitle="Whether you are drawn to an artwork, curious about an artistic tradition, or considering a bespoke commission for your space, reach us through one unified desk below."
            />
          </div>
        </SectionReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Unified Desk Channels & Exhibition Notes */}
          <div className="lg:col-span-5 space-y-8">
            <div className="ck-stock p-7 md:p-8 space-y-5">
              <div className="flex items-baseline justify-between border-b border-ink pb-3">
                <h3 className="font-display text-xl font-normal text-ink">
                  Unified desk channels
                </h3>
                <span className="ck-pencil">Direct</span>
              </div>

              <div className="ck-ruled space-y-4 text-sm">
                <div className="border-t-0 flex items-start gap-3.5 pt-1">
                  <Mail size={16} className="text-muted shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="ck-meta text-xs">Email</p>
                    <a
                      href={`mailto:${SITE_CONTACT.emailPlaceholder}`}
                      className="ck-link-slate text-ink mt-0.5"
                    >
                      {SITE_CONTACT.emailPlaceholder}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4">
                  <MessageCircle size={16} className="text-muted shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="ck-meta text-xs">WhatsApp Business</p>
                    {whatsappUrl ? (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ck-link-slate text-ink mt-0.5"
                      >
                        Message studio on WhatsApp
                      </a>
                    ) : (
                      <p className="text-xs text-muted mt-0.5">
                        {SITE_CONTACT.whatsappDisplayPlaceholder}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4">
                  <Instagram size={16} className="text-muted shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="ck-meta text-xs">Instagram</p>
                    <a
                      href={SITE_CONTACT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ck-link-slate text-ink mt-0.5"
                    >
                      {SITE_CONTACT.instagramHandlePlaceholder}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Quiet Exhibition Dispatch */}
            <div className="ck-stock p-7 md:p-8 space-y-4">
              <div className="border-b border-ink pb-3">
                <h3 className="font-display text-xl font-normal text-ink">
                  Receive seasonal stories and new works
                </h3>
              </div>
              <p className="ck-body text-xs">
                Occasional letters introducing newly documented crafts, artist reflections,
                and workshop announcements.
              </p>

              {newsletterDone ? (
                <div role="status" className="flex items-center gap-2 text-xs text-accent pt-1">
                  <CheckCircle2 size={15} />
                  <span>
                    Saved {newsletterEmail} locally (connect mailing provider for production dispatch).
                  </span>
                </div>
              ) : (
                <form onSubmit={handleNewsletter} className="space-y-4" noValidate>
                  <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
                    <div className="flex-1">
                      <label className="sr-only" htmlFor="newsletter-email">
                        Email address for exhibition updates
                      </label>
                      <input
                        id="newsletter-email"
                        type="email"
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="ck-input-ruled"
                      />
                    </div>
                    <button
                      type="submit"
                      className="ck-btn ck-btn-sm shrink-0 whitespace-nowrap"
                    >
                      Subscribe
                    </button>
                  </div>
                  {newsletterError && (
                    <p role="alert" className="text-xs text-error font-medium">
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
