import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DemoModal from './components/DemoModal';
import HomePage from './pages/HomePage';
import PlatformPage from './pages/public/PlatformPage';
import SolutionsPage from './pages/public/SolutionsPage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';
import LegalPage from './pages/public/LegalPages';
import CustomerProposalView from './pages/proposals/CustomerProposalView';
import StudioPage from './pages/studio/StudioPage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
}

function PublicLayout({ children, onOpenDemo }) {
  return (
    <div className="min-h-screen bg-brand-cream text-brand-forest font-sans selection:bg-brand-pink selection:text-white flex flex-col">
      <Navbar onOpenDemo={onOpenDemo} />
      <main className="flex-1">{children}</main>
      <Footer onOpenDemo={onOpenDemo} />
    </div>
  );
}

export default function App() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const handleOpenDemo = () => setDemoModalOpen(true);
  const handleCloseDemo = () => setDemoModalOpen(false);

  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        {/* Public Marketing Website */}
        <Route
          path="/"
          element={
            <PublicLayout onOpenDemo={handleOpenDemo}>
              <HomePage onOpenDemo={handleOpenDemo} />
            </PublicLayout>
          }
        />
        <Route
          path="/platform"
          element={
            <PublicLayout onOpenDemo={handleOpenDemo}>
              <PlatformPage onOpenDemo={handleOpenDemo} />
            </PublicLayout>
          }
        />
        <Route
          path="/solutions"
          element={
            <PublicLayout onOpenDemo={handleOpenDemo}>
              <SolutionsPage initialTab="hotels" onOpenDemo={handleOpenDemo} />
            </PublicLayout>
          }
        />
        <Route
          path="/solutions/hotels"
          element={
            <PublicLayout onOpenDemo={handleOpenDemo}>
              <SolutionsPage initialTab="hotels" onOpenDemo={handleOpenDemo} />
            </PublicLayout>
          }
        />
        <Route
          path="/solutions/travel"
          element={
            <PublicLayout onOpenDemo={handleOpenDemo}>
              <SolutionsPage initialTab="travel" onOpenDemo={handleOpenDemo} />
            </PublicLayout>
          }
        />
        <Route
          path="/about"
          element={
            <PublicLayout onOpenDemo={handleOpenDemo}>
              <AboutPage onOpenDemo={handleOpenDemo} />
            </PublicLayout>
          }
        />
        <Route
          path="/contact"
          element={
            <PublicLayout onOpenDemo={handleOpenDemo}>
              <ContactPage />
            </PublicLayout>
          }
        />
        <Route
          path="/privacy"
          element={
            <PublicLayout onOpenDemo={handleOpenDemo}>
              <LegalPage type="privacy" />
            </PublicLayout>
          }
        />
        <Route
          path="/terms"
          element={
            <PublicLayout onOpenDemo={handleOpenDemo}>
              <LegalPage type="terms" />
            </PublicLayout>
          }
        />
        <Route
          path="/cookies"
          element={
            <PublicLayout onOpenDemo={handleOpenDemo}>
              <LegalPage type="cookies" />
            </PublicLayout>
          }
        />

        {/* Interactive Product Demonstrations (Demo A & Demo B) */}
        <Route path="/demos/hotel" element={<CustomerProposalView forcedSlug="demo-hotel" />} />
        <Route path="/demos/travel" element={<CustomerProposalView forcedSlug="demo-travel" />} />

        {/* Shareable Customer-Facing Proposal Prototype */}
        <Route path="/p/:slug" element={<CustomerProposalView />} />

        {/* SalesMuse Studio Workspace */}
        <Route path="/studio/*" element={<StudioPage />} />

        {/* Fallback route */}
        <Route
          path="*"
          element={
            <PublicLayout onOpenDemo={handleOpenDemo}>
              <HomePage onOpenDemo={handleOpenDemo} />
            </PublicLayout>
          }
        />
      </Routes>

      {/* Global Interactive Consultation Modal */}
      <DemoModal isOpen={demoModalOpen} onClose={handleCloseDemo} />
    </BrowserRouter>
  );
}
