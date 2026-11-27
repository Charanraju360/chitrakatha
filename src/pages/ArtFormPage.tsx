import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { ArtworkCard } from '@/components/ArtworkCard';
import { HeritageDivider } from '@/components/HeritageDivider';
import { IllustrativePlaceholder } from '@/components/IllustrativePlaceholder';
import { InquiryForm } from '@/components/InquiryForm';
import { Layout } from '@/components/Layout';
import { MaskImageReveal } from '@/components/MotionPrimitives';
import { PageTransition } from '@/components/PageTransition';
import { ART_FORMS } from '@/data/artForms';
import { ARTISTS } from '@/data/artists';
import { ARTWORKS } from '@/data/artworks';
import { useDocumentHead } from '@/hooks/useDocumentHead';

export const ArtFormPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const artForm = ART_FORMS.find((item) => item.slug === slug);

  useDocumentHead({
    title: artForm
      ? `${artForm.title} — CHITRAKATHA`
      : 'Art Form Not Found — CHITRAKATHA',
    description: artForm
      ? `${artForm.shortIntro} (${artForm.classification})`
      : 'Requested art form exhibition essay could not be located.',
    canonicalPath: slug ? `/art-forms/${slug}` : '/art-forms',
    ogType: 'article',
  });

  if (!artForm) {
    return (
      <Layout>
        <div className="ck-container pt-32 pb-24 space-y-6">
          <p className="ck-meta text-vermilion">Archive Entry Not Found</p>
          <h1 className="ck-heading-section text-charcoal">Art form not found.</h1>
          <Link to="/#art-forms" className="ck-link-editorial text-sm uppercase tracking-[0.16em]">
            <ArrowLeft size={15} /> Return to Art Forms
          </Link>
        </div>
      </Layout>
    );
  }

  const featuredArtists = ARTISTS.filter((a) => artForm.featuredArtistIds.includes(a.id));
  const featuredArtworks = ARTWORKS.filter((aw) => aw.artFormSlug === artForm.slug);

  return (
    <Layout>
      <PageTransition>
        <article className="ck-container pt-28 md:pt-36 pb-24 space-y-16">
          <Link
            to="/#art-forms"
            className="ck-link-editorial text-xs uppercase tracking-[0.16em] text-warm-brown hover:text-vermilion"
          >
            <ArrowLeft size={14} /> Back to Explore the Art Forms
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="ck-meta text-vermilion">Expression {artForm.number}</span>
                <span className="h-px w-6 bg-brass/60" aria-hidden="true" />
                <span className="ck-meta text-warm-brown">{artForm.collectionTitle}</span>
              </div>

              <h1 className="ck-heading-section text-charcoal">{artForm.title}</h1>

              <span className="inline-block ck-meta text-[11px] px-3 py-1 border border-brass/45 bg-ivory text-charcoal">
                {artForm.classification}
              </span>

              <p className="ck-body-lead">{artForm.shortIntro}</p>

              <HeritageDivider variant="hairline" />

              <div className="space-y-4">
                <h2 className="ck-meta text-brass">Story &amp; Lineage</h2>
                <p className="ck-body">{artForm.detailedStory}</p>
                <p className="text-sm text-warm-brown leading-relaxed">
                  {artForm.culturalContext}
                </p>
                {artForm.region && (
                  <p className="text-xs uppercase tracking-[0.15em] text-brass pt-1">
                    Regional Reference: {artForm.region}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-ivory/60 border border-[rgba(173,138,80,0.32)] p-6">
                <div>
                  <h3 className="ck-meta text-vermilion mb-2.5">Materials</h3>
                  <ul className="space-y-1.5 text-sm text-charcoal">
                    {artForm.materials.map((m) => (
                      <li key={m}>• {m}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="ck-meta text-vermilion mb-2.5">Techniques</h3>
                  <ul className="space-y-1.5 text-sm text-charcoal">
                    {artForm.techniques.map((t) => (
                      <li key={t}>• {t}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-8">
              <MaskImageReveal className="border border-[rgba(173,138,80,0.38)] bg-ivory">
                {artForm.image.url ? (
                  <img
                    src={artForm.image.url}
                    alt={artForm.image.alt}
                    className="w-full aspect-[4/5] object-cover"
                  />
                ) : (
                  <IllustrativePlaceholder
                    label={artForm.title}
                    caption={artForm.image.alt}
                    aspectClass="aspect-[4/5]"
                  />
                )}
              </MaskImageReveal>

              {/* Featured Artist Attribution */}
              {featuredArtists.length > 0 && (
                <div className="border border-[rgba(173,138,80,0.3)] bg-parchment p-6 space-y-3">
                  <span className="ck-meta text-brass block">Practising Studio Attribution</span>
                  {featuredArtists.map((artist) => (
                    <div key={artist.id} className="space-y-1.5">
                      <Link
                        to={`/artists/${artist.slug}`}
                        className="font-serif text-2xl text-charcoal hover:text-vermilion inline-flex items-center gap-2"
                      >
                        {artist.name}
                        <ArrowUpRight size={16} />
                      </Link>
                      <p className="text-xs text-warm-brown">{artist.shortBio}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <HeritageDivider variant="floral" label="Featured Creations" />

          {/* Featured Works in This Expression */}
          {featuredArtworks.length > 0 && (
            <section className="space-y-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="ck-meta text-vermilion block">Selected Works</span>
                  <h2 className="font-serif text-3xl md:text-4xl text-charcoal mt-1">
                    Creations in {artForm.title}
                  </h2>
                </div>
                <Link
                  to="/#gallery"
                  className="ck-link-editorial text-xs uppercase tracking-[0.16em] text-charcoal hover:text-vermilion"
                >
                  Open Full Gallery <ArrowUpRight size={14} />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredArtworks.map((artwork) => (
                  <ArtworkCard key={artwork.id} artwork={artwork} />
                ))}
              </div>
            </section>
          )}

          {/* Inquiry Section */}
          <div className="max-w-2xl">
            <InquiryForm contextType="art-form" artFormTitle={artForm.title} />
          </div>
        </article>
      </PageTransition>
    </Layout>
  );
};
