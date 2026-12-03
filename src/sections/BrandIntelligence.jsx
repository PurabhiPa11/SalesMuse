import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, RefreshCw, SlidersHorizontal } from 'lucide-react';
import { brandIdentities } from '../data/mockData';

export default function BrandIntelligence({ onOpenDemo }) {
  const [selectedBrandIndex, setSelectedBrandIndex] = useState(0);

  const brand = brandIdentities[selectedBrandIndex];

  return (
    <section id="brand-intelligence" className="relative py-20 sm:py-28 md:py-36 bg-brand-forest text-brand-cream overflow-hidden">
      {/* Lightweight Radial Ambient Glows */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[radial-gradient(circle,rgba(7,91,66,0.28)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-[radial-gradient(circle,rgba(243,38,131,0.18)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-cream/10 border border-brand-travertine/20 text-brand-travertine text-xs font-semibold tracking-widest uppercase">
            <Palette className="w-3.5 h-3.5 text-brand-pink" />
            <span>Chameleon Brand Engine</span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-white font-medium leading-[1.06]">
            Your brand. Your identity.{' '}
            <span className="italic text-brand-travertine underline decoration-brand-pink decoration-2 underline-offset-6">
              Every detail.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-brand-cream/80 font-light leading-relaxed">
            SalesMuse seamlessly adapts proposal typography, layout geometry, color harmonies, and voice tone to honor each property's distinct heritage.
          </p>
        </div>

        {/* Brand Switcher Bar */}
        <div className="mt-12 flex flex-wrap gap-4 items-center">
          <span className="text-xs font-mono uppercase tracking-wider text-brand-travertine flex items-center gap-1.5 mr-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-brand-pink" />
            Switch Brand Persona:
          </span>

          {brandIdentities.map((item, idx) => {
            const isSelected = selectedBrandIndex === idx;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedBrandIndex(idx)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all border flex items-center gap-2 ${
                  isSelected
                    ? 'bg-brand-cream text-brand-forest border-brand-cream shadow-glow-pink'
                    : 'bg-brand-cream/10 text-brand-cream/80 border-brand-travertine/30 hover:border-brand-travertine'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: item.accentColor }}
                />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Interactive Proposal Metamorphosis Preview */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl p-6 md:p-12 shadow-2xl border transition-all duration-300"
              style={{
                backgroundColor: brand.bgTone,
                borderColor: brand.accentColor + '40',
                color: brand.id === 'st-moritz' ? '#17251F' : '#17251F'
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Visual Proposal Monograph Card */}
                <div className="lg:col-span-7 rounded-2xl overflow-hidden shadow-xl border border-black/10 relative group">
                  <div className="relative h-80 sm:h-96 overflow-hidden">
                    <img
                      src={brand.heroImage}
                      alt={brand.name}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    <div className="absolute top-4 left-4">
                      <span
                        className="text-[10px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full text-white shadow-sm"
                        style={{ backgroundColor: brand.accentColor }}
                      >
                        {brand.tag}
                      </span>
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                      <p className="text-xs font-mono uppercase tracking-widest opacity-80">
                        Private Proposal Monograph
                      </p>
                      <h3 className={`text-2xl sm:text-3xl font-medium ${brand.fontClass}`}>
                        {brand.proposalTitle}
                      </h3>
                      <p className="text-xs opacity-75">
                        Prepared for {brand.guest} • {brand.dates}
                      </p>
                    </div>
                  </div>

                  <div className="bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold">
                        Custom Curated Valuation
                      </span>
                      <p className={`text-2xl font-bold text-gray-900 ${brand.fontClass}`}>
                        {brand.value}
                      </p>
                    </div>
                    <button
                      onClick={onOpenDemo}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-transform hover:scale-105"
                      style={{ backgroundColor: brand.accentColor }}
                    >
                      Explore Format
                    </button>
                  </div>
                </div>

                {/* Identity DNA Breakdown Panel */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="space-y-1">
                    <span className="text-xs font-mono uppercase tracking-widest font-semibold" style={{ color: brand.accentColor }}>
                      Active Brand DNA Specification
                    </span>
                    <h3 className={`text-3xl font-bold ${brand.fontClass}`}>
                      {brand.name}
                    </h3>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="p-3.5 rounded-xl bg-white/70 backdrop-blur-sm border border-black/10 flex items-center justify-between text-xs">
                      <span className="font-medium text-gray-600">Typography Engine:</span>
                      <span className="font-bold text-gray-900">{brand.font}</span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/70 backdrop-blur-sm border border-black/10 flex items-center justify-between text-xs">
                      <span className="font-medium text-gray-600">Primary Tone & Accent:</span>
                      <span className="font-bold flex items-center gap-2 text-gray-900">
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: brand.accentColor }} />
                        {brand.accentName}
                      </span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white/70 backdrop-blur-sm border border-black/10 flex items-center justify-between text-xs">
                      <span className="font-medium text-gray-600">Spatial Layout Style:</span>
                      <span className="font-bold text-gray-900">{brand.tag}</span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-700 leading-relaxed font-light">
                    Every proposal generated by SalesMuse automatically conforms to the property's style guides, ensuring no sales associate ever sends an off-brand proposal again.
                  </p>

                  <div className="pt-2">
                    <button
                      onClick={() => setSelectedBrandIndex((prev) => (prev + 1) % brandIdentities.length)}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-forest hover:text-brand-pink transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Morph To Next Brand Identity</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
