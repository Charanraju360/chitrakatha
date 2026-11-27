import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { HomePage } from '@/pages/HomePage';

const ArtFormPage = lazy(() =>
  import('@/pages/ArtFormPage').then((m) => ({ default: m.ArtFormPage }))
);
const ArtworkPage = lazy(() =>
  import('@/pages/ArtworkPage').then((m) => ({ default: m.ArtworkPage }))
);
const ArtistPage = lazy(() =>
  import('@/pages/ArtistPage').then((m) => ({ default: m.ArtistPage }))
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return null;
}

const RouteFallback = () => (
  <div
    className="min-h-screen bg-parchment text-charcoal flex items-center justify-center"
    aria-live="polite"
  >
    <p className="ck-meta text-warm-brown">Entering Exhibition Room…</p>
  </div>
);

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/art-forms/:slug" element={<ArtFormPage />} />
          <Route path="/artworks/:slug" element={<ArtworkPage />} />
          <Route path="/artists/:slug" element={<ArtistPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
