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
 * Atelier artist discovery card on cotton card stock.
 */
export const ArtistCard: React.FC<ArtistCardProps> = ({ artist }) => {
  const artFormTitles = artist.artForms
    .map((slug) => ART_FORMS.find((af) => af.slug === slug)?.title)
    .filter(Boolean);

  return (
    <article className="group ck-stock border border-card-edge flex flex-col justify-between transition-colors hover:border-ink/50">
      <Link to={`/artists/${artist.slug}`} className="block overflow-hidden">
        {artist.portraitImage.url ? (
          <div className="aspect-[4/3] overflow-hidden bg-paper-2 border-b border-card-edge">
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
        <div className="space-y-2">
          <span className="ck-pencil block">
            {artist.isIllustrativeProfile ? 'Illustrative artist profile' : 'Featured artist'}
          </span>
          <h3 className="font-display text-2xl font-normal text-ink leading-snug">
            <Link to={`/artists/${artist.slug}`} className="hover:text-accent transition-colors">
              {artist.name}
            </Link>
          </h3>
          <p className="text-xs text-muted">{artist.region}</p>
          <p className="ck-body text-sm">{artist.shortBio}</p>
        </div>

        <div className="space-y-4 pt-3 border-t border-rule">
          {artFormTitles.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {artFormTitles.map((title) => (
                <span
                  key={title}
                  className="text-xs px-2.5 py-0.5 bg-paper border border-rule text-ink-2 rounded-pill"
                >
                  {title}
                </span>
              ))}
            </div>
          )}

          <Link
            to={`/artists/${artist.slug}`}
            className="ck-link-slate text-sm whitespace-nowrap"
          >
            View profile
            <ArrowUpRight size={14} strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </article>
  );
};
