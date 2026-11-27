export type ArtFormClassification =
  | 'Traditional Practice'
  | 'Traditional & Contemporary Adaptation'
  | 'Contemporary Practice'
  | 'Studio Fine Art'
  | 'Spatial & Participatory Practice';

export type CollectionKey =
  | 'heritage-folk'
  | 'studio-fine-art'
  | 'murals-experiences';

export interface ArtForm {
  id: string;
  slug: string;
  number: string;
  title: string;
  collection: CollectionKey;
  collectionTitle: string;
  classification: ArtFormClassification;
  shortIntro: string;
  detailedStory: string;
  culturalContext: string;
  materials: string[];
  techniques: string[];
  region?: string;
  image: {
    url: string;
    alt: string;
    isPlaceholder?: boolean;
  };
  featuredArtistIds: string[];
}

export type ArtworkStatus = 'Available' | 'Sold' | 'Commission Available';

export interface Artwork {
  id: string;
  slug: string;
  title: string;
  artFormSlug: string;
  artFormLabel: string;
  artistId: string;
  artistName: string;
  medium: string;
  region?: string;
  classification: ArtFormClassification;
  shortStory: string;
  backstory: string;
  culturalBackground: string;
  materialsAndTechniques: string[];
  dimensions: string;
  framingInfo: string;
  priceInr: number | null;
  priceNote: string;
  status: ArtworkStatus;
  isIllustrativeSample: boolean;
  primaryImage: {
    url: string;
    alt: string;
    aspectRatio: 'portrait' | 'landscape' | 'square';
    isPlaceholder?: boolean;
  };
  processImages: Array<{
    url: string;
    alt: string;
    caption: string;
    isPlaceholder?: boolean;
  }>;
}

export interface Artist {
  id: string;
  slug: string;
  name: string;
  isIllustrativeProfile: boolean;
  roleLabel: string;
  region: string;
  artForms: string[];
  shortBio: string;
  story: string;
  voiceQuote: string;
  portraitImage: {
    url: string;
    alt: string;
    isPlaceholder?: boolean;
  };
}

export interface CreationStage {
  number: string;
  title: string;
  artForm: string;
  description: string;
  artistNote: string;
  materials: string[];
  image: {
    url: string;
    alt: string;
    isPlaceholder?: boolean;
  };
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}
