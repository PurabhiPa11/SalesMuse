import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Compass, ArrowUpRight, Sparkles, Check, ChevronRight } from 'lucide-react';
import { luxuryImages } from '../data/mockData';

export default function AudienceSection({ onOpenDemo }) {
  const [activeAudience, setActiveAudience] = useState('hotels');

  const hotelPillars = [
  { title: 'Luxury Rooms & Suites', desc: 'Showcase penthouse residences with panoramic ocean vistas and spatial floorplans.', img: '/assets/home/hotels-resorts-hero.jpg' },
  { title: 'Michelin Dining & Cellars', desc: 'Embed private chef degustations, sommelier wine pairings, and cliffside dinners.', img: '/assets/home/demo-cliffside-degustation.jpg' },
  { title: 'Spa & Wellness Sanctuaries', desc: 'Present restorative thermal cures, private cabanas, and holistic retreat packages.', img: luxuryImages.spaSanctuary },
  { title: 'Celebration & Buyouts', desc: 'Draft full property buyout proposals for destination weddings and milestone gatherings.', img: luxuryImages.cliffsideTerrace }
];

  const travelPillars = [
  { title: 'Bespoke Curated Itineraries', desc: 'Day-by-day spatial journeys across private islands, coastal villas, and hidden lagoons.', img: '/assets/home/learn-more-itineraries.jpg' },
  { title: 'Private Yacht Charters', desc: 'Integrate Riva speedboats, Sunseekers, and crewed catamarans with live routing.', img: '/assets/home/learn-more-yacht-charters.jpg' },
  { title: 'Helicopter & Aviation Transfers', desc: 'Present seamless twin-engine arrivals and panoramic scenic flights directly into estates.', img: '/assets/home/learn-more-helicopter.jpg' },
  { title: 'Rare Cultural Access', desc: 'Offer private gallery viewings after-hours, aristocrat garden tours, and private expeditions.', img: '/assets/home/learn-more-cultural-access.jpg' }
];

  return (
    <section id="solutions" className="relative py-20 sm:py-28 md:py-36 bg-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald text-xs font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-brand-pink" />
            <span>Two Worlds of Luxury</span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-brand-forest font-medium leading-[1.06]">
            Designed for those who create{' '}
            <span className="italic underline decoration-brand-pink decoration-2 underline-offset-6">
              exceptional experiences.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-brand-forest/75 font-light leading-relaxed">
            Tailored visual intelligence engines sculpted specifically for icon properties and elite travel curators.
          </p>
        </div>

        {/* Audience Toggle Pills */}
        <div className="mt-10 flex flex-wrap gap-3 sm:gap-4 border-b border-brand-travertine/40 pb-6">
          <button
            onClick={() => setActiveAudience('hotels')}
            className={`flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
              activeAudience === 'hotels'
                ? 'bg-brand-emerald text-brand-cream shadow-glow-emerald'
                : 'bg-white text-brand-forest/70 hover:text-brand-forest border border-brand-travertine/40'
            }`}
          >
            <Building2 className="w-4 h-4 text-brand-pink" />
            <span>For Hotels & Resorts</span>
          </button>

          <button
            onClick={() => setActiveAudience('travel')}
            className={`flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
              activeAudience === 'travel'
                ? 'bg-brand-emerald text-brand-cream shadow-glow-emerald'
                : 'bg-white text-brand-forest/70 hover:text-brand-forest border border-brand-travertine/40'
            }`}
          >
            <Compass className="w-4 h-4 text-brand-pink" />
            <span>For Bespoke Travel Brands</span>
          </button>
        </div>

        {/* Dynamic Audience Showcase */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            {activeAudience === 'hotels' ? (
              <motion.div
                key="hotels-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-12"
              >
                {/* Hero Showcase Card for Hotels */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-brand-forest text-brand-cream border border-brand-travertine/30">
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                    <div className="lg:col-span-6 p-8 md:p-14 space-y-6">
                      <span className="text-xs uppercase tracking-widest text-brand-pink font-semibold">
                        Hospitality & Resort Intelligence
                      </span>
                      <h3 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-white font-medium leading-tight">
                        Transform every guest enquiry into an immersive booking journey.
                      </h3>
                      <p className="text-sm md:text-base text-brand-cream/80 font-light leading-relaxed">
                        Allow your reservations team, wedding coordinators, and concierge directors to generate bespoke visual proposals in seconds that convey the true luxury of your physical spaces.
                      </p>

                      <div className="space-y-3 pt-2">
                        {['360° Suite & Penthouse Visualizers', 'Dynamic Tasting Menu & Cellar Add-ons', 'Multi-night stay rate optimization'].map((item) => (
                          <div key={item} className="flex items-center gap-3 text-xs md:text-sm text-brand-travertine">
                            <Check className="w-4 h-4 text-brand-pink" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-4">
                        <button
                          onClick={onOpenDemo}
                          className="inline-flex items-center gap-2 bg-brand-pink hover:bg-opacity-90 text-white text-xs font-semibold uppercase tracking-wider px-7 py-3.5 rounded-full shadow-glow-pink transition-all"
                        >
                          <span>Explore for Hotels</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-6 relative h-80 sm:h-96 lg:h-[520px] overflow-hidden">
                      <img
                        src="/assets/home/hotels-resorts-hero.jpg"
                        alt="Hotels & Resorts"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-brand-forest via-brand-forest/20 to-transparent" />
                      <div className="absolute bottom-6 right-6 bg-brand-cream/90 backdrop-blur-md px-4 py-2 rounded-full text-brand-forest text-xs font-semibold">
                        Aman & Belmond Class Architecture
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4 Feature Pillars Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {hotelPillars.map((p) => (
                    <div
                      key={p.title}
                      onClick={onOpenDemo}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onOpenDemo(); }}
                      className="bg-white rounded-2xl overflow-hidden border border-brand-travertine/40 shadow-sm hover:shadow-luxury transition-all group flex flex-col justify-between cursor-pointer text-left"
                    >
                      <div className="h-44 overflow-hidden relative">
                        <img
                          src={p.img}
                          alt={p.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      </div>
                      <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-editorial text-xl font-bold text-brand-forest group-hover:text-brand-emerald transition-colors">
                            {p.title}
                          </h4>
                          <p className="text-xs text-brand-forest/70 font-light mt-1.5 leading-relaxed">
                            {p.desc}
                          </p>
                        </div>
                        <div className="pt-4 flex items-center gap-1.5 text-xs font-bold text-brand-emerald group-hover:text-brand-pink transition-colors">
                          <span>Learn more</span>
                          <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="travel-view"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-12"
              >
                {/* Hero Showcase Card for Travel Brands */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-brand-forest text-brand-cream border border-brand-travertine/30">
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                    <div className="lg:col-span-6 p-8 md:p-14 space-y-6">
                      <span className="text-xs uppercase tracking-widest text-brand-pink font-semibold">
                        Bespoke Travel & Expedition Designers
                      </span>
                      <h3 className="font-editorial text-3xl sm:text-4xl md:text-5xl text-white font-medium leading-tight">
                        Present multi-destination itineraries as living, high-conversion monographs.
                      </h3>
                      <p className="text-sm md:text-base text-brand-cream/80 font-light leading-relaxed">
                        Give ultra-high-net-worth clients an editorial preview of their upcoming journey—from private yacht transfers in Positano to chartered mountain flights and exclusive culinary residencies.
                      </p>

                      <div className="space-y-3 pt-2">
                        {['Interactive Day-by-Day Spatial Timeline', 'Private Aviation & Yacht Charter Add-ons', 'Family & Entourage Itinerary Sharing'].map((item) => (
                          <div key={item} className="flex items-center gap-3 text-xs md:text-sm text-brand-travertine">
                            <Check className="w-4 h-4 text-brand-pink" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-4">
                        <button
                          onClick={onOpenDemo}
                          className="inline-flex items-center gap-2 bg-brand-pink hover:bg-opacity-90 text-white text-xs font-semibold uppercase tracking-wider px-7 py-3.5 rounded-full shadow-glow-pink transition-all"
                        >
                          <span>Explore for Travel Brands</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="lg:col-span-6 relative h-80 sm:h-96 lg:h-[520px] overflow-hidden">
                      <img
                        src="/assets/home/travel-brands-hero.jpg"
                        alt="Travel Brands"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-brand-forest via-brand-forest/20 to-transparent" />
                      <div className="absolute bottom-6 right-6 bg-brand-cream/90 backdrop-blur-md px-4 py-2 rounded-full text-brand-forest text-xs font-semibold">
                        Private Mediterranean Charters
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4 Feature Pillars Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {travelPillars.map((p) => (
                    <div
                      key={p.title}
                      onClick={onOpenDemo}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onOpenDemo(); }}
                      className="bg-white rounded-2xl overflow-hidden border border-brand-travertine/40 shadow-sm hover:shadow-luxury transition-all group flex flex-col justify-between cursor-pointer text-left"
                    >
                      <div className="h-44 overflow-hidden relative">
                        <img
                          src={p.img}
                          alt={p.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      </div>
                      <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-editorial text-xl font-bold text-brand-forest group-hover:text-brand-emerald transition-colors">
                            {p.title}
                          </h4>
                          <p className="text-xs text-brand-forest/70 font-light mt-1.5 leading-relaxed">
                            {p.desc}
                          </p>
                        </div>
                        <div className="pt-4 flex items-center gap-1.5 text-xs font-bold text-brand-emerald group-hover:text-brand-pink transition-colors">
                          <span>Learn more</span>
                          <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
