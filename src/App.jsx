import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './sections/HeroSection';
import ProblemSection from './sections/ProblemSection';
import HowItWorks from './sections/HowItWorks';
import ProductShowcase from './sections/ProductShowcase';
import AudienceSection from './sections/AudienceSection';
import BrandIntelligence from './sections/BrandIntelligence';
import FinalCTA from './sections/FinalCTA';
import Footer from './components/Footer';
import DemoModal from './components/DemoModal';

export default function App() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const handleOpenDemo = () => setDemoModalOpen(true);
  const handleCloseDemo = () => setDemoModalOpen(false);

  return (
    <div className="min-h-screen bg-brand-cream text-brand-forest font-sans selection:bg-brand-pink selection:text-white flex flex-col">
      {/* Editorial Sticky Navigation with EXACT Uploaded Logo */}
      <Navbar onOpenDemo={handleOpenDemo} />

      <main className="flex-1">
        {/* SECTION 01 — HERO (Real-Time 3D Mediterranean Scene & Floating Proposal Book) */}
        <HeroSection onOpenDemo={handleOpenDemo} />

        {/* SECTION 02 — THE PROBLEM (Paper to 3D Spatial Dossier Unbundling) */}
        <ProblemSection />

        {/* SECTION 03 — HOW SALESMUSE WORKS (01 Bring Your World -> 04 Turn Interest into Action) */}
        <HowItWorks />

        {/* SECTION 04 — PRODUCT SHOWCASE (4 Core Interactive Capabilities) */}
        <ProductShowcase onOpenDemo={handleOpenDemo} />

        {/* SECTION 05 — TWO WORLDS OF LUXURY (Hotels & Resorts vs Travel Brands) */}
        <AudienceSection onOpenDemo={handleOpenDemo} />

        {/* SECTION 06 — BRAND INTELLIGENCE (Dynamic Style & Identity Morphing) */}
        <BrandIntelligence onOpenDemo={handleOpenDemo} />

        {/* SECTION 07 — FINAL CTA (Mediterranean Ocean Sunset & Demo Trigger) */}
        <FinalCTA onOpenDemo={handleOpenDemo} />
      </main>

      {/* SECTION 08 — EDITORIAL FOOTER (With Exact Logo and Full Links) */}
      <Footer onOpenDemo={handleOpenDemo} />

      {/* Interactive Demonstration Booking Modal */}
      <DemoModal isOpen={demoModalOpen} onClose={handleCloseDemo} />
    </div>
  );
}
