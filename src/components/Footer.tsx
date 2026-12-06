import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import chitrakathaLogo from '@/assets/images/chitrakatha-logo.jpg';
import { BRAND, BRAND_MEDIA, NAV_ITEMS, SITE_CONTACT } from '@/data/siteConfig';
import { buildWhatsAppInquiryUrl } from '@/lib/whatsapp';

/**
 * Atelier colophon block footer.
 * Deep umber ink on warm paper-2 stock, hairline rules, Sentient wordmark.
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
    <footer className="bg-paper-2 border-t border-rule text-ink">
      <div className="ck-container py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          {/* Brand Colophon */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <img
                src={BRAND_MEDIA.logoUrl}
                alt="Chitrakatha emblem"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  if (e.currentTarget.src !== chitrakathaLogo) {
                    e.currentTarget.src = chitrakathaLogo;
                  }
                }}
                className="w-12 h-12 rounded-card object-cover border border-rule shrink-0"
              />
              <span className="font-display text-2xl md:text-3xl font-light text-ink">
                Chitrakatha
              </span>
            </Link>
            <p className="font-body text-base text-ink-2 leading-relaxed max-w-md">
              {BRAND.footerStatement}
            </p>
            <p className="ck-meta">{BRAND.tagline}</p>
          </div>

          {/* Exhibition Rooms Navigation */}
          <div className="md:col-span-4 space-y-3">
            <p className="ck-meta text-ink">Exhibition rooms</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 ck-ruled pt-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id} className="border-t-0">
                  <a
                    href={isHome ? item.href : `/${item.href}`}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className="ck-link-editorial text-sm text-ink-2 hover:text-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Curatorial Desk */}
          <div className="md:col-span-3 space-y-3">
            <p className="ck-meta text-ink">Curatorial desk</p>
            <div className="ck-ruled pt-3 space-y-3 text-sm text-ink-2">
              <div className="border-t-0">
                <span className="block ck-meta text-xs">Email</span>
                <a
                  href={`mailto:${SITE_CONTACT.emailPlaceholder}`}
                  className="ck-link-editorial text-ink hover:text-accent"
                >
                  {SITE_CONTACT.emailPlaceholder}
                </a>
              </div>
              <div className="pt-3">
                <span className="block ck-meta text-xs">WhatsApp</span>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ck-link-editorial text-ink hover:text-accent"
                  >
                    Connect on WhatsApp
                  </a>
                ) : (
                  <span className="text-xs text-muted">
                    {SITE_CONTACT.whatsappDisplayPlaceholder}
                  </span>
                )}
              </div>
              <div className="pt-3">
                <span className="block ck-meta text-xs">Instagram</span>
                <a
                  href={SITE_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ck-link-editorial text-ink hover:text-accent"
                >
                  {SITE_CONTACT.instagramHandlePlaceholder}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-rule flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted">
          <p>
            © {new Date().getFullYear()} {BRAND.name} ({BRAND.pronunciation}). Digital Cultural Exhibition.
          </p>
          <p className="text-sm text-ink-2">
            {BRAND.philosophy}
          </p>
        </div>
      </div>
    </footer>
  );
};
