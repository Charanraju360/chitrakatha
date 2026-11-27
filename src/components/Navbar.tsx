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
  /** Retained for route layout compatibility; header stays warm cream with black logo and indigo links. */
  overHero?: boolean;
}

/**
 * Sticky museum-editorial navigation bar.
 * Cream background with black brand typography, Indigo Blue navigation items,
 * and real-time IntersectionObserver active-section sync.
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
    const onScroll = () => setScrolled(window.scrollY > 48);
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
    <motion.header
      initial={prefersReducedMotion ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={editorialTransition(MOTION_TIMING.text, 0.12)}
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 bg-cream/95 backdrop-blur-sm border-b border-ochre/40 text-black ${
        scrolled || mobileOpen ? 'shadow-[0_2px_16px_rgba(27,54,93,0.08)]' : ''
      }`}
    >
      <nav
        className="ck-container flex items-center justify-between h-20 md:h-24"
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
          className="group flex items-center gap-3.5 leading-none focus-visible:outline-none"
          aria-label={`${BRAND.name} — Home`}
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
            className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover border border-ochre/70 shadow-sm shrink-0"
          />
          <div className="flex flex-col">
            <span className="font-serif text-xl md:text-2xl tracking-[0.18em] font-semibold text-black">
              {BRAND.name}
            </span>
            <span className="text-[10px] tracking-[0.26em] uppercase mt-0.5 text-black/75">
              {BRAND.pronunciation}
            </span>
          </div>
        </Link>

        {/* Desktop Links in Indigo Blue with animated active indicator */}
        <ul className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = isHome && activeSection === item.id;
            return (
              <li key={item.id} className="relative">
                <a
                  href={isHome ? item.href : `/${item.href}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1.5 text-[12px] font-medium tracking-[0.16em] uppercase transition-colors duration-300 ${
                    isActive
                      ? 'active text-indigo-deep font-semibold'
                      : 'text-indigo hover:text-madder'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={editorialTransition(MOTION_TIMING.hover)}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-madder"
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-exhibition-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden p-2 -mr-2 rounded-sm text-indigo hover:bg-ivory transition-colors"
        >
          {mobileOpen ? <X size={22} strokeWidth={1.6} /> : <Menu size={22} strokeWidth={1.6} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-exhibition-menu"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: '6%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: '6%' }}
            transition={editorialTransition(MOTION_TIMING.hover)}
            className="lg:hidden bg-cream border-b border-ochre/45 text-indigo"
          >
            <div className="ck-container py-6 flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = isHome && activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={isHome ? item.href : `/${item.href}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex items-baseline justify-between py-3 border-b border-ochre/25 last:border-none transition-colors ${
                      isActive
                        ? 'active text-madder font-semibold'
                        : 'text-indigo hover:text-madder'
                    }`}
                  >
                    <span className="font-serif text-2xl">{item.label}</span>
                    <span className="ck-meta text-ochre-dark">0{idx + 1}</span>
                  </a>
                );
              })}
              <p className="pt-4 text-xs text-madder italic font-serif">
                “{BRAND.philosophy}”
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
