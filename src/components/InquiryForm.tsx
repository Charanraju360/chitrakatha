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
  allowInquiryMode?: boolean;
  selectedMode?: InquiryMode;
  onModeChange?: (mode: InquiryMode) => void;
  preselectedArtForm?: string;
  onArtFormChange?: (artForm: string) => void;
}

/**
 * Atelier letterpress inquiry card on cotton stock with ruled fields.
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
    <div className="ck-stock-framed p-8 md:p-10 space-y-6">
      <div className="relative z-10 space-y-2 border-b border-ink pb-4">
        <span className="ck-pencil block">
          {isCommissionMode ? 'Commission and curatorial desk' : 'Curatorial inquiry'}
        </span>
        <h3 className="font-display text-2xl md:text-3xl font-light text-ink">
          {artworkTitle
            ? 'Inquire about this artwork'
            : isCommissionMode
            ? 'Commission a bespoke artwork'
            : `Inquire about ${artFormTitle || 'Chitrakatha'}`}
        </h3>
        <p className="ck-body text-xs">
          {isCommissionMode
            ? 'Every custom piece is shaped collaboratively. Share your preferred art form, space, and vision; dimensions and pricing are confirmed directly with the artist.'
            : 'All acquisitions and inquiries begin with a personal conversation to confirm availability, framing, and timelines.'}
        </p>
      </div>

      {allowInquiryMode && (
        <div
          role="group"
          aria-label="Inquiry purpose"
          className="relative z-10 grid grid-cols-2 border border-rule bg-paper p-1 gap-1 rounded-pill"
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
                className={`py-2 px-3 text-sm rounded-pill transition-colors cursor-pointer ${
                  active
                    ? 'bg-ink text-paper'
                    : 'text-ink-2 hover:text-ink'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      )}

      {/* WhatsApp Business Prefilled Action */}
      <div className="relative z-10 space-y-2">
        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full ck-btn whitespace-nowrap"
          >
            <MessageCircle size={16} strokeWidth={1.5} />
            {isCommissionMode ? 'Send commission brief via WhatsApp' : 'Inquire via WhatsApp Business'}
          </a>
        ) : (
          <div className="border-l border-accent bg-paper/70 p-3.5 text-xs text-ink-2 space-y-1">
            <div className="flex items-center gap-2 font-medium text-ink">
              <MessageCircle size={14} className="text-accent shrink-0" />
              <span>WhatsApp Business inquiry ready</span>
            </div>
            <p>
              Set <code className="text-ink bg-paper-2 px-1">VITE_WHATSAPP_NUMBER</code> in{' '}
              <code className="text-ink bg-paper-2 px-1">.env.local</code> to activate
              one-click prefilled WhatsApp messages ({SITE_CONTACT.whatsappDisplayPlaceholder}).
            </p>
          </div>
        )}
      </div>

      <div className="relative z-10 flex items-center gap-3">
        <span className="h-px flex-1 bg-rule" />
        <span className="ck-pencil">
          {isCommissionMode ? 'Or complete your commission brief' : 'Or send a curatorial note'}
        </span>
        <span className="h-px flex-1 bg-rule" />
      </div>

      {submitted ? (
        <div
          role="status"
          className="relative z-10 border border-rule bg-paper p-5 space-y-2 text-sm text-ink-2"
        >
          <div className="flex items-center gap-2 text-accent font-medium">
            <CheckCircle2 size={17} />
            <span>
              {isCommissionMode
                ? `Commission brief prepared for ${name}`
                : `Inquiry prepared for ${name}`}
            </span>
          </div>
          <p className="text-xs leading-relaxed">
            {isCommissionMode ? (
              <>
                Your <strong className="text-ink">{selectedArtForm}</strong> brief ({dimensions})
                has been recorded locally for this preview session.{' '}
              </>
            ) : (
              'Your note has been recorded locally for this preview session. '
            )}
            Connect a backend endpoint or email relay to deliver inquiries directly to{' '}
            <span className="text-ink font-medium">{SITE_CONTACT.emailPlaceholder}</span>.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="ck-link-slate text-sm pt-1 cursor-pointer"
          >
            Edit inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="relative z-10 space-y-5" noValidate>
          {isCommissionMode && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block space-y-1">
                  <span className="ck-meta text-xs text-ink block">
                    Select art form *
                  </span>
                  <select
                    value={selectedArtForm}
                    onChange={(e) => {
                      setSelectedArtForm(e.target.value);
                      onArtFormChange?.(e.target.value);
                    }}
                    className="ck-input-ruled"
                  >
                    {ART_FORMS.map((af) => (
                      <option key={af.id} value={af.title}>
                        {af.number} {af.title}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="ck-meta text-xs text-ink block">
                    Approximate dimensions
                  </span>
                  <select
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    className="ck-input-ruled"
                  >
                    {COMMISSION_DIMENSION_PRESETS.map((dim) => (
                      <option key={dim} value={dim}>
                        {dim}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block space-y-1">
                <span className="ck-meta text-xs text-ink block">
                  Indicative budget in INR (optional)
                </span>
                <input
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="e.g. ₹15,000 – ₹30,000 (final quote confirmed with artist)"
                  className="ck-input-ruled"
                />
              </label>
            </>
          )}

          <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-5`}>
            <label className="block space-y-1">
              <span className="ck-meta text-xs text-ink block">
                Your name *
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ananya Rao"
                required
                className="ck-input-ruled"
              />
            </label>

            <label className="block space-y-1">
              <span className="ck-meta text-xs text-ink block">
                Email or phone *
              </span>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="you@example.com / +91..."
                required
                className="ck-input-ruled"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="ck-meta text-xs text-ink block">
              {isCommissionMode ? 'Describe your inspiration and space *' : 'Your message *'}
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
              className="ck-input-ruled resize-y"
            />
          </label>

          {error && (
            <p role="alert" className="text-xs text-error font-medium">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full ck-btn whitespace-nowrap"
          >
            <Send size={14} strokeWidth={1.5} />
            {isCommissionMode ? 'Submit commission inquiry' : 'Submit inquiry note'}
          </button>
        </form>
      )}
    </div>
  );
};
