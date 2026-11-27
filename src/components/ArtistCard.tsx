import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { IllustrativePlaceholder } from '@/components/IllustrativePlaceholder';
import { ART_FORMS } from '@/data/artForms';
import type { Artist } from '@/data/types';

interface ArtistCardProps {
  artist: Artist;
}

/**
 * Editorial artist discovery card highlighting craft discipline,
 * illustrative profile transparency, and artist voice.
 */
export const ArtistCard: React.FC<ArtistCardProps> = ({ artist }) => {
  const artFormTitles = artist.artForms
    .map((slug) => ART_FORMS.find((af) => af.slug === slug)?.title)
    .filter(Boolean);

  return (
    <article className="group border border-indigo/20 bg-cream flex flex-col justify-between transition-colors hover:border-ochre">
      <Link to={`/artists/${artist.slug}`} className="block overflow-hidden">
        {artist.portraitImage.url ? (
          <div className="aspect-[4/3] overflow-hidden bg-ivory">
            <img
              src={artist.portraitImage.url}
              alt={artist.portraitImage.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover ck-image-zoom"
            />
          </div>
        ) : (
          <IllustrativePlaceholder
            label={artist.name.replace(' (Illustrative Profile)', '')}
            caption={artist.portraitImage.alt}
            aspectClass="aspect-[4/3]"
          />
        )}
      </Link>

      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-2.5">
          <span className="ck-meta text-[10px] text-madder block">
            {artist.isIllustrativeProfile ? 'Illustrative Artist Profile' : 'Featured Artist'}
          </span>
          <h3 className="font-serif text-2xl text-indigo-deep leading-snug">
            <Link to={`/artists/${artist.slug}`} className="hover:text-madder transition-colors">
              {artist.name}
            </Link>
          </h3>
          <p className="font-sans text-xs text-charcoal/80">{artist.region}</p>
          <p className="font-sans text-sm text-charcoal leading-relaxed">{artist.shortBio}</p>
        </div>

        <div className="space-y-4 pt-3 border-t border-[rgba(173,138,80,0.2)]">
          {artFormTitles.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {artFormTitles.map((title) => (
                <span
                  key={title}
                  className="text-[11px] px-2.5 py-0.5 bg-ivory border border-[rgba(173,138,80,0.3)] text-warm-brown"
                >
                  {title}
                </span>
              ))}
            </div>
          )}

          <Link
            to={`/artists/${artist.slug}`}
            className="ck-link-editorial text-xs uppercase tracking-[0.16em] text-indigo hover:text-madder"
          >
            View Profile
            <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
};
