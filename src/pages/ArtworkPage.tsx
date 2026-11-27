import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ArtworkDetail } from '@/components/ArtworkDetail';
import { Layout } from '@/components/Layout';
import { PageTransition } from '@/components/PageTransition';
import { ARTWORKS } from '@/data/artworks';
import { useDocumentHead } from '@/hooks/useDocumentHead';

export const ArtworkPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const artwork = ARTWORKS.find((item) => item.slug === slug);

  useDocumentHead({
    title: artwork
      ? `${artwork.title} (${artwork.artFormLabel}) — CHITRAKATHA`
      : 'Artwork Not Found — CHITRAKATHA',
    description: artwork
      ? `${artwork.shortStory} Medium: ${artwork.medium}.`
      : 'Requested artwork exhibition plate could not be located.',
    canonicalPath: slug ? `/artworks/${slug}` : '/artworks',
    ogType: 'article',
    structuredData: artwork
      ? {
          '@context': 'https://schema.org',
          '@type': 'VisualArtwork',
          name: artwork.title,
          artform: artwork.artFormLabel,
          artMedium: artwork.medium,
          description: artwork.backstory,
          creator: {
            '@type': 'Person',
            name: artwork.artistName,
          },
        }
      : undefined,
  });

  if (!artwork) {
    return (
      <Layout>
        <div className="ck-container pt-32 pb-24 space-y-6">
          <p className="ck-meta text-vermilion">Archive Entry Not Found</p>
          <h1 className="ck-heading-section text-charcoal">Artwork not found.</h1>
          <Link to="/#gallery" className="ck-link-editorial text-sm uppercase tracking-[0.16em]">
            <ArrowLeft size={15} /> Return to Gallery
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <PageTransition>
        <ArtworkDetail artwork={artwork} />
      </PageTransition>
    </Layout>
  );
};
