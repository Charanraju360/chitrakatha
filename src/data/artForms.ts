import artformKalamkariImg from '@/assets/images/artform-kalamkari.webp';
import artformLippanImg from '@/assets/images/artform-lippan.webp';
import artformDotMandalaImg from '@/assets/images/artform-dot-mandala.webp';
import artformCanvasImg from '@/assets/images/artform-canvas.webp';
import artformPastelImg from '@/assets/images/artform-pastel.webp';
import artformWallMuralImg from '@/assets/images/artform-wall-mural.webp';
import artformDiyAcrylicImg from '@/assets/images/artform-diy-acrylic.webp';
import type { ArtForm } from './types';

/**
 * Modular art-form data covering all 7 expressions across 3 curatorial collections.
 * Explicitly separates verified traditional practices from contemporary interpretations.
 */
export const ART_FORMS: ArtForm[] = [
  {
    id: 'kalamkari',
    slug: 'kalamkari',
    number: '01',
    title: 'Kalamkari Style',
    collection: 'heritage-folk',
    collectionTitle: 'Heritage & Folk Expressions',
    classification: 'Traditional & Contemporary Adaptation',
    shortIntro:
      'Hand-drawn and block-printed textile narratives rooted in natural dyes, botanical motifs, and storytelling.',
    detailedStory:
      'Traditional Kalamkari—literally "pen work" (kalam meaning pen, kari meaning craft)—evolved in Andhra Pradesh and Telangana, notably through freehand Srikalahasti drawing and block-printed Machilipatnam textiles. At Chitrakatha, we honour classical natural-dye textile traditions while clearly distinguishing contemporary Kalamkari-inspired compositions painted on archival cotton paper and studio linen.',
    culturalContext:
      'Classical Kalamkari relies on bamboo pens and mordants prepared from jaggery, iron, and alum alongside botanical indigo, madder root, and myrobalan. Modern studio adaptations preserve the fine botanical line grammar and narrative cadence using archival pigments.',
    materials: [
      'Bamboo kalam or fine archival nib',
      'Natural indigo, madder, myrobalan (or archival pigment)',
      'Raw handloom cotton & handmade rag paper',
    ],
    techniques: [
      'Freehand narrative contour drawing',
      'Mordant painting and resist dyeing',
      'Layered botanical fill and border framing',
    ],
    region: 'Andhra Pradesh & Telangana (traditional lineage)',
    image: {
      url: artformKalamkariImg,
      alt: 'Hand-drawn Kalamkari-inspired tree-of-life botanical textile in natural indigo, madder crimson, and ochre on raw handloom cotton',
      isPlaceholder: false,
    },
    featuredArtistIds: ['sample-artisan-1'],
  },
  {
    id: 'lippan-kaam',
    slug: 'lippan-kaam',
    number: '02',
    title: 'Lippan Kaam',
    collection: 'heritage-folk',
    collectionTitle: 'Heritage & Folk Expressions',
    classification: 'Traditional & Contemporary Adaptation',
    shortIntro:
      'Mud-and-mirror relief craft of Kutch, where hand-rolled clay geometry catches daylight through inlaid mirrors.',
    detailedStory:
      'Rooted in the desert region of Kutch, Gujarat—traditionally adorning the interior and exterior walls of circular bhunga homes—Lippan Kaam pairs local clay with small hand-cut mirrors (abhla). The sculpted ridges naturally diffuse heat while scattered mirrors reflect sparse ambient light across quiet rooms. Studio panels translate this tactile architectural craft into framed works.',
    culturalContext:
      'Practised across communities in Kutch, Gujarat, where geometric precision, peacocks, and floral lattices celebrate harmony between earthen architecture and desert light.',
    materials: [
      'Natural clay or archival terracotta relief compound',
      'Hand-cut round and diamond mirrors (abhla)',
      'Seasoned wood panel & matte mineral lime wash',
    ],
    techniques: [
      'Hand-rolled clay coil sculpting',
      'Radial & chevron symmetry mapping',
      'Precision mirror inlay and surface finishing',
    ],
    region: 'Kutch, Gujarat',
    image: {
      url: artformLippanImg,
      alt: 'Kutch Lippan Kaam mud-and-mirror relief artwork with chalky geometric clay coils and inlaid mirrors on terracotta ground',
      isPlaceholder: false,
    },
    featuredArtistIds: ['sample-artisan-2'],
  },
  {
    id: 'dot-mandala',
    slug: 'dot-mandala',
    number: '03',
    title: 'Dot Mandala Art (Pointillism)',
    collection: 'heritage-folk',
    collectionTitle: 'Heritage & Folk Expressions',
    classification: 'Contemporary Practice',
    shortIntro:
      'Meditative concentric compositions built dot by dot with disciplined rhythm, symmetry, and tonal balance.',
    detailedStory:
      'Contemporary Dot Mandala art is a modern pointillist decorative practice inspired by circular mandala geometry and steady, rhythmic dot placement. Rather than claiming ancient lineage for modern acrylic dotting, Chitrakatha presents it transparently as a contemporary meditative studio expression informed by classical concentric symmetry.',
    culturalContext:
      'While sacred mandalas hold centuries-old philosophical roots across South Asian and Himalayan traditions, modern acrylic pointillist mandalas emerged as a contemporary craft focused on stillness and geometric rhythm.',
    materials: [
      'Matte-primed hardwood or linen panel',
      'High-pigment archival acrylics',
      'Graduated steel and bamboo dotting styluses',
    ],
    techniques: [
      'Compass & radial axis grid construction',
      'Graduated dot-size progression',
      'Concentric colour-temperature harmonies',
    ],
    image: {
      url: artformDotMandalaImg,
      alt: 'Contemporary Dot Mandala pointillism artwork on deep charcoal wood panel with saffron, ivory, and terracotta acrylic dots',
      isPlaceholder: false,
    },
    featuredArtistIds: ['sample-artisan-3'],
  },
  {
    id: 'canvas-painting',
    slug: 'canvas-painting',
    number: '04',
    title: 'Canvas Painting',
    collection: 'studio-fine-art',
    collectionTitle: 'Studio Fine Art',
    classification: 'Studio Fine Art',
    shortIntro:
      'Original oil and acrylic compositions capturing architectural memory, monsoon light, colour, and human feeling.',
    detailedStory:
      'Canvas painting at Chitrakatha brings forward contemporary studio voices who work with tactile brushwork, earthy Indian mineral palettes, and quiet narrative scenes—from sunlit sandstone courtyards to monsoon twilight over terracotta roofs.',
    culturalContext:
      'Situated within modern Indian studio painting, balancing personal visual storytelling with timeless pigments like raw umber, ochre, burnt sienna, and deep indigo.',
    materials: [
      'Gallery-wrapped cotton and linen canvas',
      'Artist-grade oils and archival acrylics',
      'Palette knives and natural bristle brushes',
    ],
    techniques: [
      'Tonal underpainting and transparent glazing',
      'Textured impasto palette-knife strokes',
      'Warm-cool shadow interplay',
    ],
    image: {
      url: artformCanvasImg,
      alt: 'Original contemporary Indian canvas painting depicting sunlit sandstone courtyard arches and terracotta steps in warm impasto brushwork',
      isPlaceholder: false,
    },
    featuredArtistIds: ['sample-artisan-1', 'sample-artisan-4'],
  },
  {
    id: 'pastel-drawing',
    slug: 'pastel-drawing',
    number: '05',
    title: 'Pastel Drawing',
    collection: 'studio-fine-art',
    collectionTitle: 'Studio Fine Art',
    classification: 'Studio Fine Art',
    shortIntro:
      'Pure dry soft pastels layered delicately over textured cotton paper to hold fleeting atmosphere and dusk light.',
    detailedStory:
      'In Pastel Drawing, unmediated dry pigment meets the tooth of handmade cotton rag paper. Without liquid binders dulling the surface, soft pastels preserve an intimate luminosity—ideal for morning river mist, quiet portraits, and contemplative light studies.',
    culturalContext:
      'Celebrated for directness of touch where every fingertip blend and chalk stroke remains visibly alive beneath museum glazing.',
    materials: [
      'Artist-grade pure pigment soft pastels',
      'Deckle-edged cotton rag & sanded archival paper',
      'Archival fixative and UV-filtered framing',
    ],
    techniques: [
      'Dry pigment optical layering',
      'Feathering and scumbling',
      'Atmospheric edge softening',
    ],
    image: {
      url: artformPastelImg,
      alt: 'Soft pastel drawing of misty river ghats and wooden boats on textured deckle-edged cotton paper',
      isPlaceholder: false,
    },
    featuredArtistIds: ['sample-artisan-2', 'sample-artisan-4'],
  },
  {
    id: 'wall-paintings',
    slug: 'wall-paintings',
    number: '06',
    title: 'Wall Paintings',
    collection: 'murals-experiences',
    collectionTitle: 'Murals & Creative Experiences',
    classification: 'Spatial & Participatory Practice',
    shortIntro:
      'Site-specific hand-painted wall murals that transform quiet homes, courtyards, and studios into living narratives.',
    detailedStory:
      'A hand-painted wall shifts the breath of an entire room. Working directly with architecture, natural window light, and lime or mineral wall surfaces, artists compose botanical vines, folk-inspired motifs, or serene tonal landscapes tailored to the space.',
    culturalContext:
      'Draws inspiration from India’s long relationship between painted walls and lived interiors, adapted thoughtfully for contemporary residential and hospitality architecture.',
    materials: [
      'Low-VOC mineral & matte interior mural paints',
      'Breathable wall primers and matte sealants',
      'Scale charcoal layout cartoons',
    ],
    techniques: [
      'Architectural proportion mapping',
      'Base tone washing & botanical freehand brushwork',
      'Protective matte surface sealing',
    ],
    image: {
      url: artformWallMuralImg,
      alt: 'Serene sunlit interior featuring a hand-painted botanical vine wall mural in sage, terracotta, and ochre above a teak bench',
      isPlaceholder: false,
    },
    featuredArtistIds: ['sample-artisan-3'],
  },
  {
    id: 'diy-acrylic',
    slug: 'diy-acrylic',
    number: '07',
    title: 'DIY Acrylic Painting',
    collection: 'murals-experiences',
    collectionTitle: 'Murals & Creative Experiences',
    classification: 'Spatial & Participatory Practice',
    shortIntro:
      'Curated beginner-friendly acrylic painting kits and guided creative activities designed to invite anyone into making.',
    detailedStory:
      'Art stays alive when people can experience the brush themselves. DIY Acrylic Painting offers thoughtfully curated kits—pre-sketched cotton panels, heritage-inspired pigment palettes, bamboo brushes, and calm step-by-step visual guides for mindful making.',
    culturalContext:
      'A modern participatory creative experience built for unhurried weekends, family gatherings, and community workshops.',
    materials: [
      'Pre-sketched primed cotton canvas panel',
      'Curated heritage-toned acrylic pigment jars',
      'Round & flat wooden brushes + step-by-step guide',
    ],
    techniques: [
      'Guided colour-blocking',
      'Simple botanical & motif outlining',
      'Accessible tonal layering for beginners',
    ],
    image: {
      url: artformDiyAcrylicImg,
      alt: 'Overhead flat-lay of a DIY acrylic painting kit with pre-sketched botanical canvas, pigment jars, brushes, and brass cup on linen',
      isPlaceholder: false,
    },
    featuredArtistIds: ['sample-artisan-3'],
  },
];
