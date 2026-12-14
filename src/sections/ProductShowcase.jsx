import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Sliders, Compass, Layout, Layers, Check, ArrowUpRight } from 'lucide-react';
import { showcaseFeatures, luxuryImages } from '../data/mockData';

export default function ProductShowcase({ onOpenDemo }) {
  const [activeTab, setActiveTab] = useState(0);

  const feature = showcaseFeatures[activeTab];

  return (
    <section id="platform" className="relative py-20 sm:py-28 md:py-36 bg-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald text-xs font-semibold tracking-widest uppercase">
            <Layout className="w-3.5 h-3.5 text-brand-emerald" />
            <span>Unified Sales Suite</span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-brand-forest font-medium leading-[1.06]">
            Your entire sales experience.{' '}
            <span className="italic underline decoration-brand-pink decoration-2 underline-offset-6">
              Beautifully connected.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-brand-forest/75 font-light leading-relaxed">
            Four specialized engines orchestrate every high-touch touchpoint between your property and your most discerning clientele.
          </p>
        </div>

        {/* Feature Tab Selector Switchboard */}
        <div className="mt-12 md:mt-16 flex flex-wrap justify-center gap-2 md:gap-4 p-2 bg-brand-travertine/25 backdrop-blur-md rounded-2xl max-w-4xl mx-auto border border-brand-travertine/40">
          {showcaseFeatures.map((item, idx) => {
            const isSelected = activeTab === idx;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(idx)}
                className={`relative px-5 py-3 rounded-xl text-xs md:text-sm font-semibold tracking-wide transition-all ${
                  isSelected
                    ? 'text-white shadow-md'
                    : 'text-brand-forest/70 hover:text-brand-forest'
                }`}
              >
                {isSelected && (
                  <motion.div
                    layoutId="showcase-tab"
                    className="absolute inset-0 bg-brand-emerald rounded-xl"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {idx === 0 && <Sparkles className="w-4 h-4 text-brand-pink" />}
                  {idx === 1 && <Sliders className="w-4 h-4 text-brand-travertine" />}
                  {idx === 2 && <Compass className="w-4 h-4 text-brand-pink" />}
                  {idx === 3 && <Layers className="w-4 h-4 text-brand-travertine" />}
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Realistic Interactive Application Interface Mockup */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="bg-brand-forest rounded-3xl overflow-hidden shadow-2xl border border-brand-travertine/30 text-brand-cream"
            >
              {/* Application Top Bar */}
              <div className="bg-brand-forest/90 px-6 py-4 border-b border-brand-travertine/20 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="h-4 w-px bg-brand-travertine/30" />
                  <span className="text-xs font-mono text-brand-travertine">
                    SalesMuse Studio • {feature.label}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <span className="text-brand-cream/60">Property:</span>
                  <span className="font-semibold text-brand-cream">Hotel Santa Caterina, Amalfi</span>
                  <div className="flex items-center gap-1.5 bg-brand-emerald/80 px-2.5 py-1 rounded-full text-[10px] font-mono text-brand-cream border border-brand-travertine/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-pink animate-pulse" />
                    Live Sync Active
                  </div>
                </div>
              </div>

              {/* Main Interface Demonstration Canvas */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-10 items-center">
                {/* Left Panel: Feature Value, Copy & Real-Time Controls */}
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-brand-pink font-semibold">
                      Feature Module {activeTab + 1} of 4
                    </span>
                    <h3 className="font-editorial text-3xl md:text-4xl font-medium text-white mt-1">
                      {feature.tagline}
                    </h3>
                  </div>

                  <p className="text-sm md:text-base text-brand-cream/80 font-light leading-relaxed">
                    {feature.description}
                  </p>

                  {/* High Value Metrics */}
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    {Object.entries(feature.metrics).map(([key, val]) => (
                      <div key={key} className="p-4 rounded-2xl bg-brand-cream/5 border border-brand-travertine/20">
                        <p className="font-editorial text-2xl font-bold text-brand-travertine">{val}</p>
                        <p className="text-[11px] uppercase tracking-wider text-brand-cream/60 mt-0.5 capitalize">{key}</p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={onOpenDemo}
                      className="inline-flex items-center gap-2 bg-brand-pink hover:bg-opacity-90 text-white text-xs font-semibold uppercase tracking-wider px-6 py-3 rounded-full shadow-glow-pink transition-all"
                    >
                      <span>Test {feature.label} Live</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Right Panel: Functional UI Simulation */}
                <div className="lg:col-span-7 bg-brand-forest/60 rounded-2xl border border-brand-travertine/20 p-5 md:p-6 space-y-5">
                  {/* Tab-Specific Interface State */}
                  {activeTab === 0 && (
                    /* AI Proposal Composer Interface */
                    <div className="space-y-4 font-sans">
                      <div className="p-4 rounded-xl bg-brand-cream/5 border border-brand-travertine/20 space-y-2">
                        <div className="flex items-center justify-between text-xs text-brand-travertine">
                          <span className="flex items-center gap-1.5 font-semibold">
                            <Sparkles className="w-3.5 h-3.5 text-brand-pink" />
                            Guest Intent Brief
                          </span>
                          <span className="text-[10px] bg-brand-emerald px-2 py-0.5 rounded text-white font-mono">
                            Natural Language Input
                          </span>
                        </div>
                        <p className="text-xs text-brand-cream/90 font-mono bg-black/30 p-3 rounded-lg border border-brand-travertine/20">
                          "{feature.interfaceDetails.prompt}"
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-brand-cream/10 border border-brand-travertine/30 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs uppercase tracking-wider text-brand-travertine font-semibold">
                            Synthesized Luxury Proposal
                          </span>
                          <span className="text-sm font-editorial font-bold text-brand-pink">
                            Total: {feature.interfaceDetails.generatedQuote}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="rounded-lg overflow-hidden relative h-28">
                            <img
                              src={luxuryImages.aiProposalSuite}
                              alt="Suite"
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-2 flex items-end">
                              <span className="text-[11px] text-white font-medium">Belvedere Cliff Suite</span>
                            </div>
                          </div>
                          <div className="rounded-lg overflow-hidden relative h-28">
                            <img
                              src={luxuryImages.aiProposalYacht}
                              alt="Yacht"
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-2 flex items-end">
                              <span className="text-[11px] text-white font-medium">Riva 56' Rivale Charter</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-1 text-[11px] text-brand-travertine">
                          <span>AI Editorial Narrative Generated</span>
                          <span className="text-brand-pink font-semibold flex items-center gap-1">
                            <Check className="w-3 h-3" /> Auto-Formatted in 1.4s
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 1 && (
                    /* Brand Studio Interface */
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl bg-brand-cream/5 border border-brand-travertine/20 space-y-3">
                        <div className="flex justify-between items-center text-xs text-brand-travertine">
                          <span className="font-semibold">Brand Design Tokens</span>
                          <span className="text-[10px] font-mono text-emerald-400">Strict Guidelines Enforced</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-[#075B42] border border-white/20" title="Emerald" />
                          <div className="w-8 h-8 rounded-lg bg-[#FFF1E3] border border-white/20" title="Vanilla Cream" />
                          <div className="w-8 h-8 rounded-lg bg-[#F32683] border border-white/20" title="Hot Pink" />
                          <div className="w-8 h-8 rounded-lg bg-[#17251F] border border-white/20" title="Deep Forest" />
                          <div className="w-8 h-8 rounded-lg bg-[#DCC8AD] border border-white/20" title="Travertine" />
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-brand-cream/10 border border-brand-travertine/30 space-y-2">
                        <p className="text-xs text-brand-travertine font-semibold">Active Typography Hierarchy</p>
                        <h4 className="font-editorial text-2xl text-white">Cormorant Garamond 600 • Editorial Display</h4>
                        <p className="text-xs font-sans text-brand-cream/70">Manrope 400 • Precision Body Text & Financial Tables</p>
                      </div>
                    </div>
                  )}

                  {activeTab === 2 && (
                    /* Experience Catalogue Interface */
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl bg-brand-cream/10 border border-brand-travertine/30 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <img
                          src={luxuryImages.experienceCatalogueYacht}
                          alt="Excursion"
                          loading="lazy"
                          decoding="async"
                          className="w-full sm:w-20 h-32 sm:h-20 rounded-xl object-cover shrink-0"
                        />
                        <div className="flex-1 space-y-1">
                          <span className="text-[10px] uppercase tracking-wider text-brand-pink font-semibold">
                            High-Margin Ancillary
                          </span>
                          <h4 className="font-editorial text-lg text-white font-bold">
                            {feature.interfaceDetails.featuredAddon}
                          </h4>
                          <p className="text-xs text-brand-travertine font-mono font-bold">
                            {feature.interfaceDetails.price} • Live Excursion Sync
                          </p>
                        </div>
                        <div className="px-3 py-1.5 bg-brand-emerald rounded-lg text-xs font-semibold text-white shrink-0">
                          Active
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-brand-cream/5 border border-brand-travertine/20 flex items-center justify-between text-xs text-brand-cream/80">
                        <span>Dynamic Add-On Basket Conversion Rate:</span>
                        <span className="font-mono font-bold text-brand-travertine">+34% vs Static PDF</span>
                      </div>
                    </div>
                  )}

                  {activeTab === 3 && (
                    /* Interactive Proposals Interface */
                    <div className="space-y-4">
                      <div className="rounded-xl overflow-hidden relative h-48 border border-brand-travertine/30">
                        <img
                          src={luxuryImages.cliffsideTerrace}
                          alt="Terrace"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-forest via-brand-forest/30 to-transparent p-4 flex flex-col justify-end">
                          <span className="text-[10px] text-brand-pink uppercase tracking-widest font-semibold">
                            Client Interactive Mode
                          </span>
                          <h4 className="font-editorial text-2xl text-white">
                            3D Spatial Monograph v3.2
                          </h4>
                          <p className="text-xs text-brand-travertine">
                            Guest viewing live in Zurich, Switzerland
                          </p>
                        </div>
                      </div>

                      <div className="flex justify-between items-center text-xs text-brand-travertine pt-1">
                        <span>Payment Terminal: Stripe VIP Wire Enabled</span>
                        <span className="text-brand-pink font-semibold">Deposit Pending Confirmation</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
