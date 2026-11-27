import type { NavItem } from './types';

export const BRAND = {
  name: 'CHITRAKATHA',
  pronunciation: 'Chitra-Kathaa',
  philosophy: 'Every art has a story. Every story has a soul.',
  tagline: 'Where traditions speak and stories live.',
  footerStatement: 'Celebrating the art. Honouring the hands. Carrying the stories forward.',
  sanskritVerse: {
    devanagari: [
      'कलानां प्रवरं चित्रं धर्मकामार्थमोक्षदम्।',
      'माङ्गल्यं परमं ह्येतद् गृहे यत्र प्रतिष्ठितम्॥',
    ],
    transliteration: [
      'Kalānāṁ pravaraṁ citraṁ dharmakāmārthamokṣadam.',
      'Māṅgalyaṁ paramaṁ hyetad gṛhe yatra pratiṣṭhitam.',
    ],
    attribution: 'Vishnudharmottara Purana (Chitrasutra)',
  },
  editorialStatements: [
    'Some stories are written. Others are painted.',
    'Art is not merely created. It is remembered.',
    'Every brushstroke carries a memory.',
    'Traditions are not just inherited. They are experienced.',
    'An artwork is a conversation between generations.',
    'Where colour, form and feeling become one.',
  ],
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'our-story', label: 'Our Story', href: '#our-story' },
  { id: 'art-forms', label: 'Art Forms', href: '#art-forms' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'creation', label: 'Creation', href: '#creation' },
  { id: 'commissions', label: 'Commissions', href: '#commissions' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

/**
 * Configurable contact & integration settings.
 * Replace placeholder values with verified studio contact details via environment variables
 * before publishing to production.
 */
export const SITE_CONTACT = {
  emailPlaceholder: import.meta.env.VITE_CONTACT_EMAIL || 'studio@chitrakatha.example',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '',
  whatsappDisplayPlaceholder: 'WhatsApp Business (configure VITE_WHATSAPP_NUMBER)',
  instagramUrl: import.meta.env.VITE_INSTAGRAM_URL || 'https://instagram.com',
  instagramHandlePlaceholder: '@chitrakatha.exhibition (placeholder)',
} as const;

export const BRAND_MEDIA = {
  /** Source: https://drive.google.com/file/d/1zkzjHM737XFuzkAhuLm_sa7BFQnQLde5/view?usp=drivesdk */
  logoUrl: 'https://drive.google.com/thumbnail?id=1zkzjHM737XFuzkAhuLm_sa7BFQnQLde5&sz=w800',
  /** Source: https://drive.google.com/file/d/1cTFBR2GgEqWo9UtXFV70mgyvW-3akqpA/view?usp=drivesdk */
  heroBackgroundUrl:
    'https://drive.google.com/thumbnail?id=1cTFBR2GgEqWo9UtXFV70mgyvW-3akqpA&sz=w2000',
} as const;

export const EXHIBITION_ROOMS = [
  { number: '01', id: 'home', title: 'Enter the World of Chitrakatha', phase: 'Phase 2' },
  { number: '02', id: 'our-story', title: 'The Story Behind the Art', phase: 'Phase 2' },
  { number: '03', id: 'art-forms', title: 'Explore the Art Forms', phase: 'Phase 3' },
  { number: '04', id: 'gallery', title: 'Stories on Canvas', phase: 'Phase 3' },
  { number: '05', id: 'creation', title: 'Behind the Creation', phase: 'Phase 4' },
  { number: '06', id: 'commissions', title: 'Create Your Own Story', phase: 'Phase 4' },
  { number: '07', id: 'contact', title: 'Contact', phase: 'Phase 4' },
] as const;
