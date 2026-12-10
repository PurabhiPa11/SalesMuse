import React from 'react';
import HeroSection from '../sections/HeroSection';
import ProblemSection from '../sections/ProblemSection';
import HowItWorks from '../sections/HowItWorks';
import ProductShowcase from '../sections/ProductShowcase';
import AudienceSection from '../sections/AudienceSection';
import BrandIntelligence from '../sections/BrandIntelligence';
import FinalCTA from '../sections/FinalCTA';

export default function HomePage({ onOpenDemo }) {
  return (
    <>
      {/* SECTION 01 — HERO (Real-Time 3D Mediterranean Scene & Floating Proposal Book) */}
      <HeroSection onOpenDemo={onOpenDemo} />

      {/* SECTION 02 — THE PROBLEM (Paper to 3D Spatial Dossier Unbundling) */}
      <ProblemSection />

      {/* SECTION 03 — HOW SALESMUSE WORKS (01 Bring Your World -> 04 Turn Interest into Action) */}
      <HowItWorks />

      {/* SECTION 04 — PRODUCT SHOWCASE (4 Core Interactive Capabilities) */}
      <ProductShowcase onOpenDemo={onOpenDemo} />

      {/* SECTION 05 — TWO WORLDS OF LUXURY (Hotels & Resorts vs Travel Brands) */}
      <AudienceSection onOpenDemo={onOpenDemo} />

      {/* SECTION 06 — BRAND INTELLIGENCE (Dynamic Style & Identity Morphing) */}
      <BrandIntelligence onOpenDemo={onOpenDemo} />

      {/* SECTION 07 — FINAL CTA (Mediterranean Ocean Sunset & Demo Trigger) */}
      <FinalCTA onOpenDemo={onOpenDemo} />
    </>
  );
}
