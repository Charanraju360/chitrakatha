import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import chitrakathaLogo from '@/assets/images/chitrakatha-logo.jpg';
import { BRAND, BRAND_MEDIA, NAV_ITEMS, SITE_CONTACT } from '@/data/siteConfig';
import { buildWhatsAppInquiryUrl } from '@/lib/whatsapp';
import { HeritageDivider } from './HeritageDivider';

/**
 * Minimal, editorial museum colophon footer.
 */
export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const whatsappUrl = buildWhatsAppInquiryUrl({ type: 'general' });

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    if (isHome) {
      const target = document.getElementById(sectionId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      event.preventDefault();
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <footer className="bg-ivory border-t border-ochre/40 text-charcoal">
      <div className="ck-container py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          {/* Brand Colophon */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-4">
              <img
                src={BRAND_MEDIA.logoUrl}
                alt="Chitrakatha emblem"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  if (e.currentTarget.src !== chitrakathaLogo) {
                    e.currentTarget.src = chitrakathaLogo;
                  }
                }}
                className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border border-ochre/70 shadow-sm shrink-0"
              />
              <span className="font-serif text-2xl md:text-3xl tracking-[0.18em] font-semibold text-indigo-deep">
                {BRAND.name}
              </span>
            </Link>
            <p className="font-serif italic text-xl text-charcoal/90 leading-snug max-w-md">
              “{BRAND.footerStatement}”
            </p>
            <p className="ck-meta text-madder">{BRAND.tagline}</p>
          </div>

          {/* Exhibition Rooms Navigation */}
          <div className="md:col-span-4 space-y-3">
            <p className="ck-meta text-ochre-dark">Exhibition Vedikas</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={isHome ? item.href : `/${item.href}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className="ck-link-editorial text-sm text-indigo hover:text-madder"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Inquiry Placeholders */}
          <div className="md:col-span-3 space-y-3">
            <p className="ck-meta text-ochre-dark">Curatorial Desk</p>
            <div className="space-y-3 text-sm text-warm-brown">
              <p>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-indigo/80">
                  Email (Placeholder)
                </span>
                <a
                  href={`mailto:${SITE_CONTACT.emailPlaceholder}`}
                  className="ck-link-editorial text-indigo hover:text-madder"
                >
                  {SITE_CONTACT.emailPlaceholder}
                </a>
              </p>
              <p>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-indigo/80">
                  WhatsApp
                </span>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ck-link-editorial text-indigo hover:text-madder"
                  >
                    Connect on WhatsApp
                  </a>
                ) : (
                  <span className="text-xs text-warm-brown">
                    {SITE_CONTACT.whatsappDisplayPlaceholder}
                  </span>
                )}
              </p>
              <p>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-indigo/80">
                  Instagram (Placeholder)
                </span>
                <a
                  href={SITE_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ck-link-editorial text-indigo hover:text-madder"
                >
                  {SITE_CONTACT.instagramHandlePlaceholder}
                </a>
              </p>
            </div>
          </div>
        </div>

        <HeritageDivider variant="floral" className="my-10" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-warm-brown">
          <p>
            © {new Date().getFullYear()} {BRAND.name} ({BRAND.pronunciation}). Digital Cultural Exhibition.
          </p>
          <p className="font-serif italic text-sm text-warm-brown">
            {BRAND.philosophy}
          </p>
        </div>
      </div>
    </footer>
  );
};
