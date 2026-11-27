import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgress } from './ScrollProgress';

interface LayoutProps {
  children: React.ReactNode;
  overHero?: boolean;
}

/**
 * Global museum exhibition shell:
 * skip-to-content accessibility link, subtle handmade paper grain,
 * scroll progress hairline, sticky editorial navbar, main landmark, and footer.
 */
export const Layout: React.FC<LayoutProps> = ({ children, overHero = false }) => {
  return (
    <div className="relative min-h-screen flex flex-col bg-parchment text-charcoal">
      <a href="#main-content" className="ck-skip-link">
        Skip to exhibition content
      </a>

      {/* Low-opacity non-blocking handmade paper texture */}
      <div className="ck-paper-grain" aria-hidden="true" />

      <ScrollProgress />
      <Navbar overHero={overHero} />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  );
};
