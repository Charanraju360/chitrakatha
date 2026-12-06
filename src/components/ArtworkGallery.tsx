import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import {
  PictureRailGallery,
  type PictureFrameStyle,
  type PictureRailItem,
} from '@/components/ui/picture-rail-gallery';
import { ART_FORMS } from '@/data/artForms';
import { ARTISTS } from '@/data/artists';
import { ARTWORKS } from '@/data/artworks';
import type { Artwork, ArtworkStatus } from '@/data/types';

type StatusFilter = 'All' | ArtworkStatus;

const STATUS_FILTERS: readonly StatusFilter[] = [
  'All',
  'Available',
  'Sold',
  'Commission Available',
];

const CURATED_HANG_STYLE: Record<
  string,
  { frame: PictureFrameStyle; mat: boolean; drop: number }
> = {
  'sample-art-01': { frame: 'black', mat: true, drop: 0.03 },
  'sample-art-02': { frame: 'oak', mat: false, drop: 0.1 },
  'sample-art-03': { frame: 'oak', mat: true, drop: -0.02 },
  'sample-art-04': { frame: 'white', mat: true, drop: 0.13 },
  'sample-art-05': { frame: 'black', mat: false, drop: 0.05 },
  'sample-art-06': { frame: 'oak', mat: true, drop: 0 },
  'sample-art-07': { frame: 'black', mat: false, drop: 0.09 },
  'sample-art-08': { frame: 'white', mat: true, drop: 0.02 },
  'sample-art-09': { frame: 'oak', mat: false, drop: 0.11 },
};

const ASPECT_RATIO_MAP: Record<Artwork['primaryImage']['aspectRatio'], number> = {
  portrait: 0.75,
  square: 1,
  landscape: 4 / 3,
};

function toPictureRailItem(artwork: Artwork): PictureRailItem {
  const hang = CURATED_HANG_STYLE[artwork.id] ?? { frame: 'black', mat: true, drop: 0 };
  const priceTag = artwork.priceInr
    ? `₹${artwork.priceInr.toLocaleString('en-IN')}`
    : 'Commission';

  return {
    id: artwork.id,
    title: artwork.title,
    artist: artwork.artistName.replace(' (Illustrative Profile)', ''),
    year: artwork.artFormLabel,
    image: artwork.primaryImage.url,
    aspect: ASPECT_RATIO_MAP[artwork.primaryImage.aspectRatio],
    frame: hang.frame,
    mat: hang.mat,
    drop: hang.drop,
    tag: artwork.status === 'Sold' ? 'Sold' : priceTag,
    href: `/artworks/${artwork.slug}`,
    details: [
      artwork.status,
      artwork.dimensions,
      artwork.medium,
      artwork.priceInr
        ? `₹${artwork.priceInr.toLocaleString('en-IN')} (${artwork.priceNote})`
        : artwork.priceNote,
    ],
  };
}

/**
 * Interactive exhibition gallery with status, art-form, and artist filters
 * paired with the physics-driven Picture Rail hanging wall.
 */
export const ArtworkGallery: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [artFormFilter, setArtFormFilter] = useState<string>('all');
  const [artistFilter, setArtistFilter] = useState<string>('all');

  const filteredArtworks = useMemo(() => {
    return ARTWORKS.filter((artwork) => {
      const matchesStatus = statusFilter === 'All' || artwork.status === statusFilter;
      const matchesForm = artFormFilter === 'all' || artwork.artFormSlug === artFormFilter;
      const matchesArtist = artistFilter === 'all' || artwork.artistId === artistFilter;
      return matchesStatus && matchesForm && matchesArtist;
    });
  }, [statusFilter, artFormFilter, artistFilter]);

  const railItems = useMemo(
    () => filteredArtworks.map(toPictureRailItem),
    [filteredArtworks]
  );

  const resetFilters = () => {
    setStatusFilter('All');
    setArtFormFilter('all');
    setArtistFilter('all');
  };

  return (
    <div className="space-y-8">
      {/* Atelier Ruled Filter Bar */}
      <div className="ck-container space-y-5">
        <div className="border-y border-rule py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Status Pills */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by availability">
            {STATUS_FILTERS.map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => {
                    setStatusFilter(status);
                  }}
                  aria-pressed={active}
                  className={`px-3.5 py-1.5 text-sm rounded-pill border transition-colors cursor-pointer ${
                    active
                      ? 'bg-ink text-paper border-ink'
                      : 'bg-paper text-ink-2 border-rule hover:border-ink hover:text-ink'
                  }`}
                >
                  {status === 'All' ? 'All works' : status}
                </button>
              );
            })}
          </div>

          {/* Art Form & Artist Selectors */}
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 text-sm text-ink-2">
              <span className="ck-meta text-xs">Art form</span>
              <select
                value={artFormFilter}
                onChange={(e) => {
                  setArtFormFilter(e.target.value);
                }}
                className="bg-paper border border-rule rounded-pill px-3 py-1.5 text-sm text-ink focus:border-accent focus:outline-none"
              >
                <option value="all">All expressions</option>
                {ART_FORMS.map((af) => (
                  <option key={af.slug} value={af.slug}>
                    {af.title}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2 text-sm text-ink-2">
              <span className="ck-meta text-xs">Artist</span>
              <select
                value={artistFilter}
                onChange={(e) => {
                  setArtistFilter(e.target.value);
                }}
                className="bg-paper border border-rule rounded-pill px-3 py-1.5 text-sm text-ink focus:border-accent focus:outline-none"
              >
                <option value="all">All studios</option>
                {ARTISTS.map((artist) => (
                  <option key={artist.id} value={artist.id}>
                    {artist.name.replace(' (Illustrative Profile)', '')}
                  </option>
                ))}
              </select>
            </label>

            {(statusFilter !== 'All' || artFormFilter !== 'all' || artistFilter !== 'all') && (
              <button
                type="button"
                onClick={resetFilters}
                className="ck-link-slate text-sm cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Results Count */}
        <div className="flex flex-wrap items-center justify-between gap-2 ck-pencil">
          <span>
            Showing <strong className="text-ink font-medium num">{filteredArtworks.length}</strong>{' '}
            illustrative exhibition works on the hanging rail
          </span>
          <span>
            Hover to light a frame, drag along the rail, or click to lift and inspect the back.
          </span>
        </div>
      </div>

      {/* Physics-Based Hanging Picture Rail Wall */}
      {railItems.length === 0 ? (
        <div className="ck-container">
          <div className="ck-stock border border-card-edge p-12 text-center space-y-4">
            <p className="font-display text-2xl text-ink">
              No artworks match this combination of filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="ck-btn ck-btn-sm"
            >
              Show all artworks
            </button>
          </div>
        </div>
      ) : (
        <PictureRailGallery
          items={railItems}
          caption="Brush along the exhibition rail to illuminate a work, slide frames gently, or lift one off the wall to read its label."
          autoplay={false}
          labels={{
            front: 'Front view',
            back: 'Gallery label',
            close: 'Return to wall',
            open: 'Click to lift and flip',
          }}
          renderDetailAction={(item) =>
            item.href ? (
              <Link
                to={item.href}
                className="ck-btn ck-btn-sm whitespace-nowrap"
              >
                Read full story
                <ArrowUpRight size={14} strokeWidth={1.5} />
              </Link>
            ) : null
          }
          action={
            <a
              href="#commissions"
              onClick={(e) => {
                const target = document.getElementById('commissions');
                if (target) {
                  e.preventDefault();
                  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  window.history.replaceState(null, '', '/#commissions');
                }
              }}
              className="ck-btn ck-btn-sm whitespace-nowrap"
            >
              Commission a bespoke story
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </a>
          }
        />
      )}
    </div>
  );
};
