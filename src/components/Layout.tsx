import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgress } from './ScrollProgress';

interface LayoutProps {
  children: React.ReactNode;
  overHero?: boolean;
}

/**
 * Global Atelier exhibition shell:
 * skip-to-content accessibility link, luminous limewash air,
 * scroll hairline, edge-aligned navbar, main landmark, and colophon footer.
 */
export const Layout: React.FC<LayoutProps> = ({ children, overHero = false }) => {
  return (
    <div className="ck-air relative min-h-screen flex flex-col bg-paper text-ink-2">
      <a href="#main-content" className="ck-skip-link">
        Skip to exhibition content
      </a>

      <ScrollProgress />
      <Navbar overHero={overHero} />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  );
};
