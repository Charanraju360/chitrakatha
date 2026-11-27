import storyArtisanHandsImg from '@/assets/images/story-artisan-hands.webp';
import heroExhibitionImg from '@/assets/images/hero-exhibition.webp';
import artformLippanImg from '@/assets/images/artform-lippan.webp';
import artformDotMandalaImg from '@/assets/images/artform-dot-mandala.webp';
import artformCanvasImg from '@/assets/images/artform-canvas.webp';
import artformDiyAcrylicImg from '@/assets/images/artform-diy-acrylic.webp';
import type { CreationStage } from './types';

/**
 * Documentary creation stages for Section 05 ("Behind the Creation").
 * Covers raw materials, sketching, clay shaping & mirror setting, dot repetition,
 * impasto & pastel layering, and participatory making.
 */
export const CREATION_STAGES: CreationStage[] = [
  {
    number: '01',
    title: 'Gathering Earth, Clay & Raw Surface',
    artForm: 'Raw Materials',
    description:
      'Every piece begins before the first mark: soaking handmade cotton sheets, grinding mineral pigments in clay bowls, and conditioning natural earth compounds.',
    artistNote: 'Preparation slows the mind until the surface feels ready.',
    materials: ['Cotton rag & handloom cloth', 'Mineral & botanical pigments', 'Earthen clay bowls'],
    image: {
      url: storyArtisanHandsImg,
      alt: 'Documentary studio view of artisan hands with earthen bowls of vermilion, turmeric, terracotta, and indigo pigments over handmade cotton paper',
      isPlaceholder: false,
    },
  },
  {
    number: '02',
    title: 'Kalamkari Contour & Botanical Flow',
    artForm: 'Kalamkari Style',
    description:
      'Fine bamboo-pen outlines trace lotus vines, stems, and border rhythms across cloth before layered indigo, madder, and ochre washes settle into the weave.',
    artistNote: 'A steady line breathes at the same pace as the hand holding the kalam.',
    materials: ['Bamboo kalam / fine nib', 'Treated cotton weave', 'Madder & indigo washes'],
    image: {
      url: heroExhibitionImg,
      alt: 'Detailed view of Kalamkari-inspired bamboo-pen lotus linework and mineral pigment washes on raw handloom cotton',
      isPlaceholder: false,
    },
  },
  {
    number: '03',
    title: 'Shaping Clay Coils & Setting Mirrors',
    artForm: 'Lippan Kaam',
    description:
      'Soft clay is hand-rolled into fine ridges, laid along geometric symmetry lines, and inlaid with small hand-cut mirrors (abhla) that answer shifting room light.',
    artistNote: 'Relief and mirror only converse once the clay dries to a matte whisper.',
    materials: ['Terracotta clay relief mix', 'Hand-cut abhla mirrors', 'Matte lime wash'],
    image: {
      url: artformLippanImg,
      alt: 'Close-up of Kutch Lippan Kaam sculpted off-white clay coils and inlaid mirrors on terracotta ground',
      isPlaceholder: false,
    },
  },
  {
    number: '04',
    title: 'Rhythmic Pointillist Dot Placement',
    artForm: 'Dot Mandala',
    description:
      'Starting from a single central point along faint compass axes, graduated styluses build ring upon ring of raised dots in calibrated colour progressions.',
    artistNote: 'Symmetry is never rushed—one pause between dots keeps the circle true.',
    materials: ['Graduated dotting styluses', 'Matte wood panel', 'High-pigment acrylics'],
    image: {
      url: artformDotMandalaImg,
      alt: 'Concentric acrylic dot pattern built outward in saffron, ivory, and terracotta on charcoal wood',
      isPlaceholder: false,
    },
  },
  {
    number: '05',
    title: 'Layering Brushwork, Impasto & Dry Pastel',
    artForm: 'Canvas & Pastel',
    description:
      'Underpaintings give way to palette-knife texture in studio canvases or velvety dry chalk strokes on toothy cotton paper, capturing warm afternoon and dawn light.',
    artistNote: 'Texture holds shadow just as colour holds memory.',
    materials: ['Linen canvas & cotton rag', 'Oils, palette knives & soft pastels', 'Cold-wax matte seal'],
    image: {
      url: artformCanvasImg,
      alt: 'Textured impasto oil and acrylic brushwork capturing sunlit sandstone arches',
      isPlaceholder: false,
    },
  },
  {
    number: '06',
    title: 'Atmospheric Softening & Guided Making',
    artForm: 'Pastel & DIY Acrylic',
    description:
      'From final fingertip blending on river pastel studies to assembling pre-sketched DIY acrylic kits, the craft concludes ready for quiet rooms or welcoming new hands.',
    artistNote: 'The story continues when someone brings the artwork—or brush—into their own home.',
    materials: ['Pre-sketched cotton panels', 'Curated heritage pigment jars', 'Archival cotton mat'],
    image: {
      url: artformDiyAcrylicImg,
      alt: 'Overhead view of a guided DIY acrylic painting kit with pre-sketched botanical canvas, pigment jars, and wooden brushes',
      isPlaceholder: false,
    },
  },
];
