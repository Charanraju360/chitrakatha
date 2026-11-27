import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { PageTransition } from '@/components/PageTransition';
import type { InquiryMode } from '@/components/InquiryForm';
import { Hero } from '@/sections/Hero';
import { OurStory } from '@/sections/OurStory';
import { ExploreArtForms } from '@/sections/ExploreArtForms';
import { StoriesOnCanvas } from '@/sections/StoriesOnCanvas';
import { BehindCreation } from '@/sections/BehindCreation';
import { CreateYourStory } from '@/sections/CreateYourStory';
import { Contact } from '@/sections/Contact';
import { ART_FORMS } from '@/data/artForms';
import { BRAND } from '@/data/siteConfig';
import { useDocumentHead } from '@/hooks/useDocumentHead';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export const HomePage: React.FC = () => {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const [inquiryMode, setInquiryMode] = useState<InquiryMode>('general');
  const [commissionArtForm, setCommissionArtForm] = useState<string>(ART_FORMS[0].title);

  useDocumentHead({
    title: `${BRAND.name} — Where Traditions Speak and Stories Live`,
    description:
      'CHITRAKATHA is an immersive digital cultural exhibition of Indian art forms, artisan craftsmanship, and visual storytelling across Kalamkari, Lippan Kaam, Dot Mandala, Canvas, Pastel, Wall Murals, and DIY Acrylics.',
    canonicalPath: '/',
    ogType: 'website',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ExhibitionEvent',
      name: 'CHITRAKATHA — An Immersive Digital Exhibition of Indian Art, Culture & Stories',
      description: BRAND.philosophy,
      eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
    },
  });

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        }, 60);
      }
    }
  }, [location.hash, prefersReducedMotion]);

  return (
    <Layout overHero>
      <PageTransition>
        {/* SECTION 01 — HERO ("Enter the World of Chitrakatha") */}
        <Hero />

        {/* SECTION 02 — THE STORY BEHIND THE ART ("Why Chitrakatha Exists") */}
        <OurStory />

        {/* SECTION 03 — EXPLORE THE ART FORMS ("Seven Expressions. Countless Stories.") */}
        <ExploreArtForms />

        {/* SECTION 04 — STORIES ON CANVAS ("Discover the Art. Feel the Story.") */}
        <StoriesOnCanvas />

        {/* SECTION 05 — BEHIND THE CREATION ("Every Detail Has a Story.") */}
        <BehindCreation />

        {/* SECTION 06 — CREATE YOUR OWN STORY ("Your Memory. Your Space. Your Artwork.") */}
        <CreateYourStory
          selectedArtForm={commissionArtForm}
          onStartCommission={(artFormTitle) => {
            setCommissionArtForm(artFormTitle);
            setInquiryMode('commission');
          }}
        />

        {/* SECTION 07 — CONTACT ("Every Story Begins With a Conversation.") */}
        <Contact
          inquiryMode={inquiryMode}
          onInquiryModeChange={setInquiryMode}
          commissionArtForm={commissionArtForm}
          onCommissionArtFormChange={setCommissionArtForm}
        />
      </PageTransition>
    </Layout>
  );
};
