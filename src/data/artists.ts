import storyArtisanHandsImg from '@/assets/images/story-artisan-hands.webp';
import type { Artist } from './types';

/**
 * Illustrative artist and artisan discovery profiles.
 * Clearly labelled as illustrative sample entries—no real artisan identities,
 * credentials, or biographies are fabricated.
 */
export const ARTISTS: Artist[] = [
  {
    id: 'sample-artisan-1',
    slug: 'illustrative-textile-narrative-atelier',
    name: 'Kala-Rekha Studio (Illustrative Profile)',
    isIllustrativeProfile: true,
    roleLabel: 'Illustrative Sample Profile · Natural Dye Linework & Canvas',
    region: 'Illustrative Lineage Reference · Coastal Andhra Inspiration',
    artForms: ['kalamkari', 'canvas-painting'],
    shortBio:
      'Illustrative studio profile representing practitioners who bridge hand-drawn Kalamkari botanical grammar with contemporary framed works.',
    story:
      'This illustrative profile demonstrates how Chitrakatha presents an artist’s background, regional inspiration, and material discipline. Once verified partner artisans are onboarded, this entry is replaced with documented biographical notes and studio photography.',
    voiceQuote:
      'When natural indigo settles into handloom cotton, the cloth begins to remember every line.',
    portraitImage: {
      url: storyArtisanHandsImg,
      alt: 'Illustrative documentary portrait of artisan hands working with fine bamboo brush and earthen pigment bowls',
      isPlaceholder: false,
    },
  },
  {
    id: 'sample-artisan-2',
    slug: 'illustrative-kutch-relief-and-pigment-studio',
    name: 'Maru-Bhumi Craft Collective (Illustrative Profile)',
    isIllustrativeProfile: true,
    roleLabel: 'Illustrative Sample Profile · Clay Relief & Dry Pastel Studies',
    region: 'Illustrative Lineage Reference · Kutch Craft Inspiration',
    artForms: ['lippan-kaam', 'pastel-drawing'],
    shortBio:
      'Illustrative collective profile focused on sculpted mud-and-mirror geometric reliefs and soft pastel atmosphere studies.',
    story:
      'Created as an illustrative sample entry to showcase relief and dry-pigment craftsmanship. No real craftsperson credentials or commercial endorsements are implied here.',
    voiceQuote:
      'Clay holds stillness; small mirrors return the room’s changing daylight back to you.',
    portraitImage: {
      url: '',
      alt: 'Illustrative placeholder portrait for clay relief and pastel studio collective',
      isPlaceholder: true,
    },
  },
  {
    id: 'sample-artisan-3',
    slug: 'illustrative-pointillism-and-mural-practitioner',
    name: 'Bindu-Vistar Atelier (Illustrative Profile)',
    isIllustrativeProfile: true,
    roleLabel: 'Illustrative Sample Profile · Dot Mandala, Murals & Guided Kits',
    region: 'Illustrative Studio Reference · Contemporary Practice',
    artForms: ['dot-mandala', 'wall-paintings', 'diy-acrylic'],
    shortBio:
      'Illustrative studio profile dedicated to meditative pointillist panels, site-specific interior wall murals, and guided DIY painting kits.',
    story:
      'Created as an illustrative sample entry representing contemporary spatial muralists and workshop educators who invite visitors to experience painting first-hand.',
    voiceQuote:
      'One steady dot at a time turns restless attention into quiet symmetry.',
    portraitImage: {
      url: '',
      alt: 'Illustrative placeholder portrait for contemporary mural and pointillism studio',
      isPlaceholder: true,
    },
  },
  {
    id: 'sample-artisan-4',
    slug: 'illustrative-fine-art-studio-painter',
    name: 'Varnam Studio (Illustrative Profile)',
    isIllustrativeProfile: true,
    roleLabel: 'Illustrative Sample Profile · Studio Canvas & Soft Pastel',
    region: 'Illustrative Studio Reference · Contemporary Fine Art',
    artForms: ['canvas-painting', 'pastel-drawing'],
    shortBio:
      'Illustrative studio profile exploring Indian architectural memory, monsoon dusk, and river light through oil, acrylic, and soft pastels.',
    story:
      'Created as an illustrative sample entry for the Stories on Canvas gallery. Real artist biographies and studio archives will populate this view upon verification.',
    voiceQuote:
      'Light on sandstone at five in the evening carries its own quiet language.',
    portraitImage: {
      url: '',
      alt: 'Illustrative placeholder portrait for contemporary studio painter',
      isPlaceholder: true,
    },
  },
];
