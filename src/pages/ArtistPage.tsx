import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { ArtworkCard } from '@/components/ArtworkCard';
import { HeritageDivider } from '@/components/HeritageDivider';
import { IllustrativePlaceholder } from '@/components/IllustrativePlaceholder';
import { Layout } from '@/components/Layout';
import { MaskImageReveal } from '@/components/MotionPrimitives';
import { PageTransition } from '@/components/PageTransition';
import { ART_FORMS } from '@/data/artForms';
import { ARTISTS } from '@/data/artists';
import { ARTWORKS } from '@/data/artworks';
import { useDocumentHead } from '@/hooks/useDocumentHead';

export const ArtistPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const artist = ARTISTS.find((item) => item.slug === slug);

  useDocumentHead({
    title: artist
      ? `${artist.name} — CHITRAKATHA`
      : 'Artist Not Found — CHITRAKATHA',
    description: artist
      ? artist.shortBio
      : 'Requested artist profile could not be located.',
    canonicalPath: slug ? `/artists/${slug}` : '/artists',
    ogType: 'article',
    structuredData: artist
      ? {
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: artist.name,
          description: artist.shortBio,
        }
      : undefined,
  });

  if (!artist) {
    return (
      <Layout>
        <div className="ck-container pt-32 pb-24 space-y-6">
          <p className="ck-meta text-vermilion">Archive Entry Not Found</p>
          <h1 className="ck-heading-section text-charcoal">Artist profile not found.</h1>
          <Link to="/#gallery" className="ck-link-editorial text-sm uppercase tracking-[0.16em]">
            <ArrowLeft size={15} /> Return to Gallery
          </Link>
        </div>
      </Layout>
    );
  }

  const practisedForms = ART_FORMS.filter((af) => artist.artForms.includes(af.slug));
  const artistArtworks = ARTWORKS.filter((aw) => aw.artistId === artist.id);

  return (
    <Layout>
      <PageTransition>
        <article className="ck-container pt-28 md:pt-36 pb-24 space-y-16">
          <Link
            to="/#gallery"
            className="ck-link-editorial text-xs uppercase tracking-[0.16em] text-warm-brown hover:text-vermilion"
          >
            <ArrowLeft size={14} /> Back to Stories on Canvas
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <MaskImageReveal className="border border-[rgba(173,138,80,0.35)] bg-ivory">
                {artist.portraitImage.url ? (
                  <img
                    src={artist.portraitImage.url}
                    alt={artist.portraitImage.alt}
                    className="w-full aspect-[3/4] object-cover"
                  />
                ) : (
                  <IllustrativePlaceholder
                    label={artist.name}
                    caption={artist.portraitImage.alt}
                    aspectClass="aspect-[3/4]"
                  />
                )}
              </MaskImageReveal>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <span className="ck-meta text-vermilion block">{artist.roleLabel}</span>
              <h1 className="ck-heading-artist text-charcoal">{artist.name}</h1>
              <p className="ck-meta text-warm-brown">{artist.region}</p>

              <HeritageDivider variant="hairline" />

              <blockquote className="ck-quote-editorial text-indian-red">
                “{artist.voiceQuote}”
              </blockquote>

              <p className="ck-body">{artist.story}</p>

              {practisedForms.length > 0 && (
                <div className="space-y-3 pt-2">
                  <span className="ck-meta text-brass block">Artistic Expressions</span>
                  <div className="flex flex-wrap gap-3">
                    {practisedForms.map((af) => (
                      <Link
                        key={af.slug}
                        to={`/art-forms/${af.slug}`}
                        className="inline-flex items-center gap-2 border border-[rgba(173,138,80,0.4)] bg-ivory/70 px-4 py-2 text-xs uppercase tracking-[0.14em] text-charcoal hover:border-vermilion hover:text-vermilion transition-colors"
                      >
                        {af.title}
                        <ArrowUpRight size={13} />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {artistArtworks.length > 0 && (
            <>
              <HeritageDivider variant="mandala" label="Works in Exhibition" />
              <section className="space-y-8">
                <h2 className="font-serif text-3xl md:text-4xl text-charcoal">
                  Illustrative Works Attributed to This Profile
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {artistArtworks.map((artwork) => (
                    <ArtworkCard key={artwork.id} artwork={artwork} />
                  ))}
                </div>
              </section>
            </>
          )}
        </article>
      </PageTransition>
    </Layout>
  );
};
