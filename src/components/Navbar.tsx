import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import chitrakathaLogo from '@/assets/images/chitrakatha-logo.jpg';
import { BRAND, BRAND_MEDIA, NAV_ITEMS } from '@/data/siteConfig';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { editorialTransition, MOTION_TIMING } from '@/lib/motion';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

interface NavbarProps {
  overHero?: boolean;
}

/**
 * Atelier edge-aligned exhibition navigation bar.
 * Limewash paper surface with hairline rule, Sentient wordmark,
 * and Hanken Grotesk sentence-case links with slate active underline.
 */
export const Navbar: React.FC<NavbarProps> = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const activeSection = useActiveSection(SECTION_IDS, 'home', isHome);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    setMobileOpen(false);
    if (isHome) {
      const target = document.getElementById(sectionId);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        window.history.replaceState(null, '', `/#${sectionId}`);
      }
    } else {
      event.preventDefault();
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-(--z-sticky-nav) bg-paper border-b border-rule text-ink transition-shadow duration-200 ${
        scrolled || mobileOpen ? 'shadow-card' : ''
      }`}
    >
      <nav
        className="ck-container flex items-center justify-between h-16 md:h-20 gap-6"
        aria-label="Primary exhibition navigation"
      >
        <Link
          to="/"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            }
          }}
          className="group flex items-center gap-3 leading-none shrink-0"
          aria-label={`${BRAND.name}, Home`}
        >
          <img
            src={BRAND_MEDIA.logoUrl}
            alt="Chitrakatha emblem"
            referrerPolicy="no-referrer"
            onError={(e) => {
              if (e.currentTarget.src !== chitrakathaLogo) {
                e.currentTarget.src = chitrakathaLogo;
              }
            }}
            className="w-9 h-9 md:w-10 md:h-10 rounded-card object-cover border border-rule shrink-0"
          />
          <span className="font-display text-xl md:text-2xl font-normal text-ink tracking-display">
            Chitrakatha
          </span>
        </Link>

        {/* Desktop Links: Hanken Grotesk 400, sentence case, untracked */}
        <ul className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.filter((item) => item.id !== 'contact').map((item) => {
            const isActive = isHome && activeSection === item.id;
            return (
              <li key={item.id} className="relative">
                <a
                  href={isHome ? item.href : `/${item.href}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`py-1 text-sm font-body transition-colors duration-200 whitespace-nowrap ${
                    isActive
                      ? 'text-ink underline decoration-accent underline-offset-4'
                      : 'text-ink-2 hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={isHome ? '#contact' : '/#contact'}
            onClick={(e) => handleNavClick(e, 'contact')}
            className="hidden sm:inline-flex ck-btn ck-btn-sm whitespace-nowrap"
          >
            Inquire
          </a>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-exhibition-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 -mr-2 rounded-pill text-ink hover:bg-paper-2 transition-colors"
          >
            {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-exhibition-menu"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={editorialTransition(MOTION_TIMING.hover)}
            className="lg:hidden bg-paper border-b border-rule text-ink"
          >
            <div className="ck-container py-6 flex flex-col">
              <div className="ck-ruled">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = isHome && activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={isHome ? item.href : `/${item.href}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex items-baseline justify-between py-3 transition-colors ${
                        isActive ? 'text-accent' : 'text-ink hover:text-accent'
                      }`}
                    >
                      <span className="font-display text-xl">{item.label}</span>
                      <span className="ck-pencil num">0{idx + 1}</span>
                    </a>
                  );
                })}
              </div>
              <p className="pt-4 text-sm text-muted font-body">
                “{BRAND.philosophy}”
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
