import heroExhibitionImg from '@/assets/images/hero-exhibition.webp';
import storyArtisanHandsImg from '@/assets/images/story-artisan-hands.webp';
import artformKalamkariImg from '@/assets/images/artform-kalamkari.webp';
import artformLippanImg from '@/assets/images/artform-lippan.webp';
import artformDotMandalaImg from '@/assets/images/artform-dot-mandala.webp';
import artformCanvasImg from '@/assets/images/artform-canvas.webp';
import artformPastelImg from '@/assets/images/artform-pastel.webp';
import artformWallMuralImg from '@/assets/images/artform-wall-mural.webp';
import artformDiyAcrylicImg from '@/assets/images/artform-diy-acrylic.webp';
import artworkKalamkari2Img from '@/assets/images/artwork-kalamkari-2.webp';
import artworkCanvas2Img from '@/assets/images/artwork-canvas-2.webp';
import type { Artwork } from './types';

/**
 * 9 illustrative sample artworks spanning all 7 Chitrakatha expressions.
 * All titles, dimensions, prices, and statuses are clearly marked as illustrative samples
 * until verified studio inventory is connected.
 */
export const ARTWORKS: Artwork[] = [
  {
    id: 'sample-art-01',
    slug: 'illustrative-tree-of-quiet-waters',
    title: 'Tree of Quiet Waters',
    artFormSlug: 'kalamkari',
    artFormLabel: 'Kalamkari Style',
    artistId: 'sample-artisan-1',
    artistName: 'Kala-Rekha Studio (Illustrative Profile)',
    medium: 'Natural-inspired archival pigments & bamboo-pen ink on handloom cotton',
    region: 'Coastal Andhra Kalamkari Lineage (Adapted)',
    classification: 'Traditional & Contemporary Adaptation',
    shortStory:
      'A flourishing botanical tree study celebrating patient pen linework and madder-indigo harmony.',
    backstory:
      'This illustrative work honours the calm discipline of hand-drawn Kalamkari line grammar—where flowering vines unfold rhythmically across unbleached handloom cloth without haste.',
    culturalBackground:
      'Draws directly on classical Srikalahasti floral motifs while framing the central tree with generous open cotton negative space for quiet interior display.',
    materialsAndTechniques: [
      'Unbleached handloom cotton',
      'Fine bamboo kalam linework',
      'Indigo, madder crimson & myrobalan ochre tones',
    ],
    dimensions: '24 × 32 in (61 × 81 cm)',
    framingInfo: 'Presented unframed with hand-hemmed border; museum teak framing available on inquiry.',
    priceInr: 18500,
    priceNote: 'Illustrative sample price in INR',
    status: 'Available',
    isIllustrativeSample: true,
    primaryImage: {
      url: artformKalamkariImg,
      alt: 'Illustrative sample artwork Tree of Quiet Waters showing Kalamkari-inspired lotus and botanical tree motifs on handloom cotton',
      aspectRatio: 'portrait',
      isPlaceholder: false,
    },
    processImages: [
      {
        url: heroExhibitionImg,
        alt: 'Close-up detail of fine bamboo-pen lotus vine shading and mineral pigment grain',
        caption: 'Detail study: pigment saturation along handloom cotton slub.',
      },
      {
        url: storyArtisanHandsImg,
        alt: 'Studio preparation of mineral pigment bowls and fine bamboo brush',
        caption: 'Studio preparation: earthen pigment bowls prior to linework.',
      },
    ],
  },
  {
    id: 'sample-art-02',
    slug: 'illustrative-desert-mirrors-at-dusk',
    title: 'Desert Mirrors at Dusk',
    artFormSlug: 'lippan-kaam',
    artFormLabel: 'Lippan Kaam',
    artistId: 'sample-artisan-2',
    artistName: 'Maru-Bhumi Craft Collective (Illustrative Profile)',
    medium: 'Sculpted natural clay relief, lime wash & hand-cut mirrors on seasoned panel',
    region: 'Kutch, Gujarat (Craft Lineage)',
    classification: 'Traditional & Contemporary Adaptation',
    shortStory:
      'Hand-rolled geometric clay coils cradling small abhla mirrors that catch shifting afternoon light.',
    backstory:
      'Inspired by the mud-and-mirror walls of Kutch’s circular bhunga dwellings, this illustrative panel arranges chevrons and radial petals to reflect gentle sidelight across a matte terracotta ground.',
    culturalBackground:
      'Rooted in rural Kutchi relief craft where locally sourced clay and mirrors cool and brighten arid interiors.',
    materialsAndTechniques: [
      'Archival terracotta-toned clay compound',
      'Hand-rolled relief ridges',
      'Inlaid round and diamond abhla mirrors',
    ],
    dimensions: '20 × 20 in (51 × 51 cm)',
    framingInfo: 'Ready-to-hang seasoned wood backing with concealed cleat.',
    priceInr: 14200,
    priceNote: 'Illustrative sample price in INR',
    status: 'Available',
    isIllustrativeSample: true,
    primaryImage: {
      url: artformLippanImg,
      alt: 'Illustrative sample Lippan Kaam artwork featuring geometric white clay coils and inlaid mirrors on terracotta panel',
      aspectRatio: 'square',
      isPlaceholder: false,
    },
    processImages: [],
  },
  {
    id: 'sample-art-03',
    slug: 'illustrative-sandstone-courtyard-five-pm',
    title: 'Sandstone Courtyard at Five',
    artFormSlug: 'canvas-painting',
    artFormLabel: 'Canvas Painting',
    artistId: 'sample-artisan-4',
    artistName: 'Varnam Studio (Illustrative Profile)',
    medium: 'Oil and textured acrylic on stretched linen canvas',
    region: 'Contemporary Indian Studio Practice',
    classification: 'Studio Fine Art',
    shortStory:
      'Late afternoon warmth resting on quiet sandstone arches and terracotta courtyard steps.',
    backstory:
      'Built through layered palette-knife strokes and warm ochre glazes, this illustrative canvas study pauses on the stillness of an empty courtyard just before sunset.',
    culturalBackground:
      'Contemporary fine-art study drawing colour memory from Rajasthan and Deccan sandstone architecture.',
    materialsAndTechniques: [
      'Stretched archival linen canvas',
      'Layered impasto oil & acrylic',
      'Floating natural wood gallery frame',
    ],
    dimensions: '30 × 22 in (76 × 56 cm)',
    framingInfo: 'Includes thin floating natural teak gallery frame.',
    priceInr: 26000,
    priceNote: 'Illustrative sample price in INR',
    status: 'Available',
    isIllustrativeSample: true,
    primaryImage: {
      url: artformCanvasImg,
      alt: 'Illustrative sample canvas painting of sunlit sandstone courtyard arches in warm ochre and burnt sienna',
      aspectRatio: 'landscape',
      isPlaceholder: false,
    },
    processImages: [],
  },
  {
    id: 'sample-art-04',
    slug: 'illustrative-river-ghats-morning-mist',
    title: 'River Ghats in Morning Mist',
    artFormSlug: 'pastel-drawing',
    artFormLabel: 'Pastel Drawing',
    artistId: 'sample-artisan-2',
    artistName: 'Maru-Bhumi Craft Collective (Illustrative Profile)',
    medium: 'Pure pigment soft pastels on deckle-edged cotton rag paper',
    region: 'Contemporary Studio Study',
    classification: 'Studio Fine Art',
    shortStory:
      'Soft chalk strokes capturing dawn haze rising quietly above stone steps and wooden boats.',
    backstory:
      'Drawn solely with dry soft pastels layered gently into handmade cotton rag paper, allowing warm parchment tones to breathe beneath rose-ochre and slate mist.',
    culturalBackground:
      'An atmospheric study of early-morning river stillness using direct dry pigment.',
    materialsAndTechniques: [
      'Artist-grade soft pastels',
      '300gsm deckle-edged cotton rag',
      'Light archival fixative',
    ],
    dimensions: '16 × 22 in (41 × 56 cm)',
    framingInfo: 'Supplied mounted on acid-free cotton mat; glass framing recommended.',
    priceInr: 12800,
    priceNote: 'Illustrative sample price in INR',
    status: 'Sold',
    isIllustrativeSample: true,
    primaryImage: {
      url: artformPastelImg,
      alt: 'Illustrative sample soft pastel drawing of misty stone river ghats and wooden boats on deckle-edged paper',
      aspectRatio: 'portrait',
      isPlaceholder: false,
    },
    processImages: [],
  },
  {
    id: 'sample-art-05',
    slug: 'illustrative-concentric-stillness-iv',
    title: 'Concentric Stillness IV',
    artFormSlug: 'dot-mandala',
    artFormLabel: 'Dot Mandala Art (Pointillism)',
    artistId: 'sample-artisan-3',
    artistName: 'Bindu-Vistar Atelier (Illustrative Profile)',
    medium: 'Archival acrylic pointillism on matte charcoal wood panel',
    region: 'Contemporary Pointillist Practice',
    classification: 'Contemporary Practice',
    shortStory:
      'Thousands of graduated acrylic dots radiating outward in saffron, ivory, and terracotta.',
    backstory:
      'Painted over unhurried sessions using steel dotting tools, this illustrative panel explores how disciplined radial repetition creates quiet visual depth.',
    culturalBackground:
      'A contemporary meditative studio practice inspired by geometric symmetry rather than historical sacred mandala painting.',
    materialsAndTechniques: [
      'Matte-sealed hardwood panel',
      'Graduated acrylic dot layering',
      'Protective satin varnish',
    ],
    dimensions: '18 × 18 in (46 × 46 cm)',
    framingInfo: 'Gallery-edged dark panel; ready to hang.',
    priceInr: 11500,
    priceNote: 'Illustrative sample price in INR',
    status: 'Available',
    isIllustrativeSample: true,
    primaryImage: {
      url: artformDotMandalaImg,
      alt: 'Illustrative sample Dot Mandala pointillism artwork on charcoal wood panel',
      aspectRatio: 'square',
      isPlaceholder: false,
    },
    processImages: [],
  },
  {
    id: 'sample-art-06',
    slug: 'illustrative-lotus-reeds-river-scroll',
    title: 'Lotus & Reeds River Scroll',
    artFormSlug: 'kalamkari',
    artFormLabel: 'Kalamkari Style',
    artistId: 'sample-artisan-1',
    artistName: 'Kala-Rekha Studio (Illustrative Profile)',
    medium: 'Botanical-toned inks and earth washes on handmade cotton paper',
    region: 'Inspired by Andhra Kalamkari Borders',
    classification: 'Traditional & Contemporary Adaptation',
    shortStory:
      'Horizontal narrative study of blooming lotuses and rippling water framed by geometric bands.',
    backstory:
      'Conceived as an intimate horizontal scroll on deckle-edged cotton paper, pairing rhythmic ink reeds with warm madder, indigo, and turmeric washes.',
    culturalBackground:
      'Contemporary paper adaptation inspired by traditional Kalamkari border architecture and botanical pacing.',
    materialsAndTechniques: [
      'Handmade deckle-edged cotton paper',
      'Waterproof ink linework',
      'Layered natural-inspired washes',
    ],
    dimensions: '24 × 18 in (61 × 46 cm)',
    framingInfo: 'Unframed archival scroll; float-mounting recommended.',
    priceInr: 15800,
    priceNote: 'Illustrative sample price in INR',
    status: 'Sold',
    isIllustrativeSample: true,
    primaryImage: {
      url: artworkKalamkari2Img,
      alt: 'Illustrative sample Kalamkari-inspired horizontal scroll depicting river reeds and lotus ponds',
      aspectRatio: 'landscape',
      isPlaceholder: false,
    },
    processImages: [
      {
        url: storyArtisanHandsImg,
        alt: 'Artisan hand outlining botanical reeds with fine bamboo brush',
        caption: 'Process view: fine ink outlining on deckle-edged cotton sheet.',
      },
    ],
  },
  {
    id: 'sample-art-07',
    slug: 'illustrative-monsoon-lanterns-twilight',
    title: 'Monsoon Lanterns at Twilight',
    artFormSlug: 'canvas-painting',
    artFormLabel: 'Canvas Painting',
    artistId: 'sample-artisan-4',
    artistName: 'Varnam Studio (Illustrative Profile)',
    medium: 'Impasto oil on gallery-wrapped linen',
    region: 'Contemporary Studio Practice',
    classification: 'Studio Fine Art',
    shortStory:
      'Warm saffron window glow resisting heavy slate monsoon clouds over terracotta roofs.',
    backstory:
      'An expressive vertical study in warm-against-cool contrast, built with broad palette-knife ridges that catch overhead gallery light.',
    culturalBackground:
      'Explores monsoon memory and domestic warmth within contemporary Indian painterly abstraction.',
    materialsAndTechniques: [
      'Gallery-wrapped linen canvas',
      'Oil impasto brushwork & knife textures',
      'Archival cold-wax matte finish',
    ],
    dimensions: '24 × 32 in (61 × 81 cm)',
    framingInfo: 'Deep-edge wrapped canvas; optional shadowbox frame.',
    priceInr: 24500,
    priceNote: 'Illustrative sample price in INR',
    status: 'Available',
    isIllustrativeSample: true,
    primaryImage: {
      url: artworkCanvas2Img,
      alt: 'Illustrative sample vertical impasto canvas painting of monsoon twilight over terracotta rooftops',
      aspectRatio: 'portrait',
      isPlaceholder: false,
    },
    processImages: [],
  },
  {
    id: 'sample-art-08',
    slug: 'illustrative-courtyard-botanical-wall-mural',
    title: 'Sanctuary Vine Wall Mural',
    artFormSlug: 'wall-paintings',
    artFormLabel: 'Wall Paintings',
    artistId: 'sample-artisan-3',
    artistName: 'Bindu-Vistar Atelier (Illustrative Profile)',
    medium: 'Matte mineral & low-VOC architectural mural paint on lime wall',
    region: 'Site-Specific Spatial Commission',
    classification: 'Spatial & Participatory Practice',
    shortStory:
      'Bespoke hand-painted sage and terracotta botanical vines tailored to quiet living spaces.',
    backstory:
      'Created directly on site to echo natural daylight entering the room, softening architectural corners with calm organic movement.',
    culturalBackground:
      'Translates traditional Indian courtyard wall-painting sensibility into restrained modern interiors.',
    materialsAndTechniques: [
      'Low-VOC matte mineral paints',
      'Custom scale wall mapping',
      'Breathable protective matte coat',
    ],
    dimensions: 'Custom to wall dimensions (e.g. 10 × 8 ft)',
    framingInfo: 'Painted directly on interior/courtyard wall surface.',
    priceInr: null,
    priceNote: 'Commission quoted after site & wall measurement consultation',
    status: 'Commission Available',
    isIllustrativeSample: true,
    primaryImage: {
      url: artformWallMuralImg,
      alt: 'Illustrative sample bespoke botanical wall painting mural inside a serene sunlit room',
      aspectRatio: 'landscape',
      isPlaceholder: false,
    },
    processImages: [],
  },
  {
    id: 'sample-art-09',
    slug: 'illustrative-lotus-study-diy-acrylic-kit',
    title: 'Lotus Study — Guided DIY Acrylic Kit',
    artFormSlug: 'diy-acrylic',
    artFormLabel: 'DIY Acrylic Painting',
    artistId: 'sample-artisan-3',
    artistName: 'Bindu-Vistar Atelier (Illustrative Profile)',
    medium: 'Pre-sketched cotton canvas, heritage acrylic palette & bamboo brushes',
    region: 'Participatory Studio Experience',
    classification: 'Spatial & Participatory Practice',
    shortStory:
      'A complete beginner-friendly painting experience designed for quiet, unhurried creativity at home.',
    backstory:
      'Includes a lightly outlined lotus study, curated heritage-toned acrylic pigments (vermilion, turmeric, indigo, warm cream), natural brushes, and a step-by-step illustrated booklet.',
    culturalBackground:
      'Created to lower the threshold into painterly expression while introducing thoughtful Indian colour harmonies.',
    materialsAndTechniques: [
      '10 × 10 in pre-primed cotton canvas',
      'Four non-toxic heritage-toned acrylic jars',
      '4 wooden brushes + illustrated guide',
    ],
    dimensions: '10 × 10 in (25 × 25 cm) boxed studio kit',
    framingInfo: 'Stretched panel included; workshop/group editions available.',
    priceInr: 1950,
    priceNote: 'Illustrative sample kit price in INR',
    status: 'Commission Available',
    isIllustrativeSample: true,
    primaryImage: {
      url: artformDiyAcrylicImg,
      alt: 'Illustrative sample DIY Acrylic Painting kit with pre-sketched botanical canvas and pigment jars',
      aspectRatio: 'landscape',
      isPlaceholder: false,
    },
    processImages: [],
  },
];
