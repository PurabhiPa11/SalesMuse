import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronRight } from 'lucide-react';
import MediterraneanScene from '../three/MediterraneanScene';

export default function HeroSection({ onOpenDemo }) {
  const [pageIndex, setPageIndex] = useState(0);
  const heroRef = useRef(null);
  const [isHeroVisible, setIsHeroVisible] = useState(true);

  // High-performance IntersectionObserver: pauses Three.js render loop when hero is offscreen
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsHeroVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  const handleNextPage = () => {
    setPageIndex((prev) => (prev + 1) % 4);
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-brand-forest"
    >
      {/* 3D Real-time WebGL Background & Interactive Mediterranean Environment */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <MediterraneanScene
          pageIndex={pageIndex}
          onBookClick={handleNextPage}
          isVisible={isHeroVisible}
        />
      </div>

      {/* Subtle cinematic gradient vignette to preserve high editorial legibility */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-brand-forest/90 via-brand-forest/45 to-transparent lg:bg-gradient-to-r lg:from-brand-forest/90 lg:via-brand-forest/40 lg:to-transparent w-full lg:w-3/5" />
      <div className="absolute inset-x-0 bottom-0 h-32 z-10 pointer-events-none bg-gradient-to-t from-brand-forest/70 to-transparent" />

      {/* Main Hero Content Grid */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 pt-24 sm:pt-32 md:pt-36 pb-8 lg:pb-16 w-full flex-1 flex flex-col justify-center pointer-events-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline & Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-5 md:space-y-8 pointer-events-auto"
          >
            {/* Category Pill Tag */}
            <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-brand-cream/15 backdrop-blur-md border border-brand-travertine/30 text-brand-cream text-[10px] sm:text-xs font-semibold tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-brand-pink animate-ping shrink-0" />
              <span>Spatial Sales Intelligence</span>
              <span className="text-brand-travertine/60 hidden sm:inline">•</span>
              <span className="text-brand-travertine hidden sm:inline">Mediterranean Edition</span>
            </div>

            {/* Main Editorial Headline */}
            <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.04] text-brand-cream font-medium">
              Turn every enquiry into an{' '}
              <span className="italic font-normal text-brand-travertine underline decoration-brand-pink decoration-2 underline-offset-8">
                experience.
              </span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-sm sm:text-lg md:text-xl text-brand-cream/85 font-light leading-relaxed max-w-xl">
              Create immersive, personalised sales proposals for luxury hospitality and travel brands. Replace static PDFs with living, high-conversion architectural monographs.
            </p>

            {/* CTA Button Group */}
            <div className="pt-1 sm:pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#problem"
                className="inline-flex items-center gap-2 sm:gap-2.5 bg-brand-cream text-brand-forest hover:bg-white text-xs sm:text-sm font-semibold tracking-wider uppercase px-5 sm:px-7 py-3 sm:py-3.5 rounded-full shadow-lg transition-all transform hover:-translate-y-0.5 hover:shadow-glow-emerald"
              >
                <span>Explore SalesMuse</span>
                <ChevronRight className="w-4 h-4 text-brand-emerald" />
              </a>

              <button
                onClick={onOpenDemo}
                className="inline-flex items-center gap-2 sm:gap-2.5 bg-brand-pink text-white hover:bg-opacity-90 text-xs sm:text-sm font-semibold tracking-wider uppercase px-5 sm:px-7 py-3 sm:py-3.5 rounded-full shadow-glow-pink transition-all transform hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>Get a Demo</span>
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-4 sm:pt-6 grid grid-cols-3 gap-3 sm:gap-6 border-t border-brand-travertine/20 max-w-md">
              <div>
                <p className="font-editorial text-2xl sm:text-3xl font-semibold text-brand-cream">3.8x</p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-brand-travertine font-medium">Proposal Engagement</p>
              </div>
              <div>
                <p className="font-editorial text-2xl sm:text-3xl font-semibold text-brand-cream">+42%</p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-brand-travertine font-medium">Suite Upgrade Uptake</p>
              </div>
              <div>
                <p className="font-editorial text-2xl sm:text-3xl font-semibold text-brand-cream">60s</p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-wider text-brand-travertine font-medium">AI Generation Time</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Provides clean vertical stage on mobile/tablet and side stage on desktop for the 3D Book */}
          <div className="lg:col-span-6 h-[270px] sm:h-[320px] lg:h-auto pointer-events-none" />
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-20 pb-8 flex justify-center pointer-events-none">
        <a
          href="#problem"
          className="pointer-events-auto flex flex-col items-center gap-2 text-brand-cream/70 hover:text-brand-cream transition-colors group"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] font-medium font-sans">
            Scroll to Discover
          </span>
          <div className="w-6 h-10 rounded-full border border-brand-cream/40 flex items-start justify-center p-1.5">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className="w-1.5 h-2 bg-brand-pink rounded-full"
            />
          </div>
        </a>
      </div>
    </section>
  );
}
