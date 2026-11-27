import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { ART_FORMS } from '@/data/artForms';
import { SITE_CONTACT } from '@/data/siteConfig';
import { buildWhatsAppInquiryUrl } from '@/lib/whatsapp';

export type InquiryMode = 'general' | 'commission';

export const COMMISSION_DIMENSION_PRESETS = [
  'Small Study (approx. 12 × 16 in)',
  'Medium Statement (approx. 20 × 28 in)',
  'Large Gallery Piece (approx. 30 × 40 in)',
  'Custom Wall Mural (site dimensions)',
  'Workshop / Group DIY Kits',
] as const;

interface InquiryFormProps {
  contextType: 'artwork' | 'art-form' | 'commission' | 'general';
  artworkTitle?: string;
  artistName?: string;
  medium?: string;
  priceInr?: number | null;
  artFormTitle?: string;
  compact?: boolean;
  /** Enable switching between General Inquiry and Custom Commission inside one unified form. */
  allowInquiryMode?: boolean;
  selectedMode?: InquiryMode;
  onModeChange?: (mode: InquiryMode) => void;
  preselectedArtForm?: string;
  onArtFormChange?: (artForm: string) => void;
}

/**
 * Unified curatorial and commission inquiry form.
 * Uses Indigo Blue for all form labels and fields with Madder Crimson accent lines.
 */
export const InquiryForm: React.FC<InquiryFormProps> = ({
  contextType,
  artworkTitle,
  artistName,
  medium,
  priceInr,
  artFormTitle,
  compact = false,
  allowInquiryMode = false,
  selectedMode,
  onModeChange,
  preselectedArtForm,
  onArtFormChange,
}) => {
  const [internalMode, setInternalMode] = useState<InquiryMode>(
    contextType === 'commission' ? 'commission' : 'general'
  );
  const mode = selectedMode ?? internalMode;
  const isCommissionMode = allowInquiryMode ? mode === 'commission' : contextType === 'commission';

  const [selectedArtForm, setSelectedArtForm] = useState<string>(
    preselectedArtForm || ART_FORMS[0].title
  );
  const [dimensions, setDimensions] = useState<string>(COMMISSION_DIMENSION_PRESETS[1]);
  const [budget, setBudget] = useState('');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState(() => {
    if (artworkTitle) {
      return `I would love to learn more about "${artworkTitle}" and inquire about availability or framing.`;
    }
    if (artFormTitle) {
      return `I am interested in exploring an original work or custom commission in ${artFormTitle}.`;
    }
    return '';
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedArtForm) {
      setSelectedArtForm(preselectedArtForm);
    }
  }, [preselectedArtForm]);

  const handleModeSwitch = (next: InquiryMode) => {
    setInternalMode(next);
    onModeChange?.(next);
    setError(null);
    setSubmitted(false);
  };

  const whatsappUrl = buildWhatsAppInquiryUrl({
    type: contextType === 'artwork' ? 'artwork' : isCommissionMode ? 'commission' : 'general',
    artworkTitle,
    artistName,
    medium,
    priceInr,
    artForm: isCommissionMode ? selectedArtForm : artFormTitle,
    dimensions: isCommissionMode ? dimensions : undefined,
    budget: isCommissionMode && budget.trim() ? budget.trim() : undefined,
    senderName: name.trim() || undefined,
    notes: message.trim() || undefined,
  });

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name so our curatorial desk can address you.');
      return;
    }
    if (!contact.trim() || contact.trim().length < 5) {
      setError('Please provide a valid email address or phone number.');
      return;
    }
    if (!message.trim()) {
      setError(
        isCommissionMode
          ? 'Please describe the inspiration, memory, or space for your commission.'
          : 'Please include a brief note about your interest.'
      );
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <div className="border border-indigo/25 border-t-4 border-t-madder bg-ivory/75 p-6 md:p-7 space-y-5">
      <div className="space-y-1.5 border-b border-madder/45 pb-4">
        <span className="ck-meta text-madder block">
          {isCommissionMode ? 'Commission & Curatorial Desk' : 'Curatorial Inquiry'}
        </span>
        <h3 className="font-serif text-2xl md:text-3xl text-indigo-deep">
          {artworkTitle
            ? 'Inquire About This Artwork'
            : isCommissionMode
            ? 'Commission a Bespoke Artwork'
            : `Inquire About ${artFormTitle || 'Chitrakatha'}`}
        </h3>
        <p className="font-sans text-xs text-charcoal leading-relaxed">
          {isCommissionMode
            ? 'Every custom piece is shaped collaboratively. Share your preferred art form, space, and vision—dimensions and pricing are confirmed directly with the artist.'
            : 'All acquisitions and inquiries begin with a personal conversation to confirm availability, framing, and timelines.'}
        </p>
      </div>

      {allowInquiryMode && (
        <div
          role="group"
          aria-label="Inquiry purpose"
          className="grid grid-cols-2 border border-indigo/35 bg-cream p-1 gap-1"
        >
          {(
            [
              { id: 'general', label: 'General & Artwork' },
              { id: 'commission', label: 'Custom Commission' },
            ] as const
          ).map((option) => {
            const active = mode === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleModeSwitch(option.id)}
                className={`py-2 px-3 text-[11px] uppercase tracking-[0.16em] font-medium transition-colors ${
                  active
                    ? 'bg-madder text-[#FAF6ED]'
                    : 'text-indigo hover:text-madder'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      )}

      {/* WhatsApp Business Prefilled Action */}
      <div className="space-y-2">
        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2.5 bg-ochre text-charcoal px-5 py-3 text-xs uppercase tracking-[0.16em] font-semibold hover:bg-madder hover:text-[#FAF6ED] transition-colors"
          >
            <MessageCircle size={16} strokeWidth={1.6} />
            {isCommissionMode ? 'Send Commission Brief via WhatsApp' : 'Inquire via WhatsApp Business'}
          </a>
        ) : (
          <div className="border-l-2 border-madder bg-cream p-3.5 text-xs text-charcoal space-y-1">
            <div className="flex items-center gap-2 font-medium text-indigo-deep">
              <MessageCircle size={14} className="text-madder shrink-0" />
              <span>WhatsApp Business Inquiry Ready</span>
            </div>
            <p className="font-sans text-charcoal/85">
              Set <code className="text-indigo bg-ivory px-1">VITE_WHATSAPP_NUMBER</code> in{' '}
              <code className="text-indigo bg-ivory px-1">.env.local</code> to activate
              one-click prefilled WhatsApp messages ({SITE_CONTACT.whatsappDisplayPlaceholder}).
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-madder/55" />
        <span className="ck-meta text-[10px] text-indigo">
          {isCommissionMode ? 'Or Complete Your Commission Brief' : 'Or Send a Curatorial Note'}
        </span>
        <span className="h-px flex-1 bg-madder/55" />
      </div>

      {submitted ? (
        <div
          role="status"
          className="border border-madder/50 bg-cream p-5 space-y-2 text-sm text-charcoal"
        >
          <div className="flex items-center gap-2 text-madder font-medium">
            <CheckCircle2 size={17} />
            <span>
              {isCommissionMode
                ? `Commission Brief Prepared for ${name}`
                : `Inquiry Prepared for ${name}`}
            </span>
          </div>
          <p className="font-sans text-xs text-warm-brown leading-relaxed">
            {isCommissionMode ? (
              <>
                Your <strong className="text-indigo">{selectedArtForm}</strong> brief ({dimensions})
                has been recorded locally for this preview session.{' '}
              </>
            ) : (
              'Your note has been recorded locally for this preview session. '
            )}
            Connect a backend endpoint or email relay to deliver inquiries directly to{' '}
            <span className="text-indigo font-medium">{SITE_CONTACT.emailPlaceholder}</span>.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="ck-link-editorial text-xs uppercase tracking-[0.15em] text-madder pt-1"
          >
            Edit Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {isCommissionMode && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="ck-meta text-[11px] text-indigo font-semibold block">
                    Select Art Form *
                  </span>
                  <select
                    value={selectedArtForm}
                    onChange={(e) => {
                      setSelectedArtForm(e.target.value);
                      onArtFormChange?.(e.target.value);
                    }}
                    className="w-full bg-cream border border-indigo/45 px-3.5 py-2.5 text-sm text-indigo focus:border-madder focus:outline-none"
                  >
                    {ART_FORMS.map((af) => (
                      <option key={af.id} value={af.title}>
                        {af.number} · {af.title}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="ck-meta text-[11px] text-indigo font-semibold block">
                    Approximate Dimensions
                  </span>
                  <select
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    className="w-full bg-cream border border-indigo/45 px-3.5 py-2.5 text-sm text-indigo focus:border-madder focus:outline-none"
                  >
                    {COMMISSION_DIMENSION_PRESETS.map((dim) => (
                      <option key={dim} value={dim}>
                        {dim}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="ck-meta text-[11px] text-indigo font-semibold block">
                  Indicative Budget in INR (Optional)
                </span>
                <input
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="e.g. ₹15,000 – ₹30,000 (final quote confirmed with artist)"
                  className="w-full bg-cream border border-indigo/45 px-3.5 py-2.5 text-sm text-indigo placeholder:text-indigo/50 focus:border-madder focus:outline-none"
                />
              </label>
            </>
          )}

          <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-4`}>
            <label className="block space-y-1.5">
              <span className="ck-meta text-[11px] text-indigo font-semibold block">
                Your Name *
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ananya Rao"
                required
                className="w-full bg-cream border border-indigo/45 px-3.5 py-2.5 text-sm text-indigo placeholder:text-indigo/50 focus:border-madder focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="ck-meta text-[11px] text-indigo font-semibold block">
                Email or Phone *
              </span>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="you@example.com / +91..."
                required
                className="w-full bg-cream border border-indigo/45 px-3.5 py-2.5 text-sm text-indigo placeholder:text-indigo/50 focus:border-madder focus:outline-none"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="ck-meta text-[11px] text-indigo font-semibold block">
              {isCommissionMode ? 'Describe Your Inspiration & Space *' : 'Your Message *'}
            </span>
            <textarea
              rows={compact ? 3 : 4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                isCommissionMode
                  ? 'Tell us about the wall or room, colours you gravitate toward, or a memory you would like translated into art...'
                  : 'Share a question about an artwork, tradition, or exhibition...'
              }
              required
              className="w-full bg-cream border border-indigo/45 px-3.5 py-2.5 text-sm text-indigo placeholder:text-indigo/50 focus:border-madder focus:outline-none resize-y"
            />
          </label>

          {error && (
            <p role="alert" className="text-xs text-madder font-medium">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2.5 bg-madder text-[#FAF6ED] px-5 py-3 text-xs uppercase tracking-[0.18em] font-medium hover:bg-madder-dark transition-colors"
          >
            <Send size={14} strokeWidth={1.6} />
            {isCommissionMode ? 'Submit Commission Inquiry' : 'Submit Inquiry Note'}
          </button>
        </form>
      )}
    </div>
  );
};
