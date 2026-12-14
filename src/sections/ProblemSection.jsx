import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, FileText, Sparkles, CheckCircle2, ArrowRight, ShieldAlert } from 'lucide-react';
import { luxuryImages } from '../data/mockData';

export default function ProblemSection() {
  const [unfolded, setUnfolded] = useState(true);

  return (
    <section id="problem" className="relative py-20 sm:py-28 md:py-36 bg-brand-cream overflow-hidden">
      {/* Anchor for About navigation */}
      <div id="about" className="absolute -top-16 left-0" />
      {/* Lightweight Radial Ambient Glows (zero blur-repaint lag) */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(circle,rgba(220,200,173,0.35)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[radial-gradient(circle,rgba(233,165,189,0.28)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-emerald/10 border border-brand-emerald/20 text-brand-emerald text-xs font-semibold tracking-widest uppercase">
            <Layers className="w-3.5 h-3.5 text-brand-emerald" />
            <span>The Proposal Paradigm Shift</span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-brand-forest font-medium leading-[1.08]">
            Luxury deserves a better way to be{' '}
            <span className="italic underline decoration-brand-pink decoration-2 underline-offset-6">
              presented.
            </span>
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-brand-forest/75 font-light leading-relaxed">
            Your customers aren't just choosing a room or a destination. They're choosing an experience. The way you present it should reflect that.
          </p>

          {/* Interactive Transform Toggle */}
          <div className="pt-2 flex justify-center">
            <div className="inline-flex items-center p-1.5 rounded-full bg-brand-travertine/30 border border-brand-travertine">
              <button
                onClick={() => setUnfolded(false)}
                className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                  !unfolded
                    ? 'bg-brand-forest text-brand-cream shadow-sm'
                    : 'text-brand-forest/70 hover:text-brand-forest'
                }`}
              >
                Traditional PDF
              </button>
              <button
                onClick={() => setUnfolded(true)}
                className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                  unfolded
                    ? 'bg-brand-emerald text-brand-cream shadow-glow-emerald'
                    : 'text-brand-forest/70 hover:text-brand-forest'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-brand-pink" />
                <span>SalesMuse Spatial Dossier</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3D Dimensional Transformation Showcase */}
        <div className="mt-16 md:mt-20">
          <AnimatePresence mode="wait">
            {!unfolded ? (
              /* Traditional Static PDF State */
              <motion.div
                key="static-doc"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5 }}
                className="max-w-2xl mx-auto bg-white rounded-xl shadow-xl border border-gray-200 p-8 md:p-12 font-sans space-y-6 text-gray-700"
              >
                <div className="flex items-center justify-between pb-6 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <FileText className="w-8 h-8 text-gray-400" />
                    <div>
                      <h4 className="font-semibold text-gray-900">Villa_Quotation_Final_v3.pdf</h4>
                      <p className="text-xs text-gray-400">Attached Email Document • 2.4 MB</p>
                    </div>
                  </div>
                  <span className="flex items-center gap-1.5 text-xs font-medium text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    Static & Low Engagement
                  </span>
                </div>

                <div className="space-y-4 text-xs md:text-sm text-gray-600">
                  <p>Dear Mr. Vance,</p>
                  <p>
                    Thank you for your enquiry regarding your Mediterranean summer stay. Please find our standard quote below. Please wire 50% deposit to the account on page 4 to hold availability.
                  </p>
                  <div className="bg-gray-50 p-4 rounded border border-gray-200 font-mono text-xs space-y-2">
                    <div className="flex justify-between font-bold text-gray-800">
                      <span>Item</span>
                      <span>Rate</span>
                    </div>
                    <div className="flex justify-between border-t pt-1">
                      <span>Belvedere Suite (7 nights)</span>
                      <span>€21,000.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Yacht Excursion (Optional)</span>
                      <span>€4,800.00</span>
                    </div>
                    <div className="flex justify-between border-t pt-1 font-bold">
                      <span>Estimated Total</span>
                      <span>€25,800.00</span>
                    </div>
                  </div>
                  <p className="text-gray-400 italic text-xs">
                    * Rates subject to change without prior notice. Photos available on our generic website.
                  </p>
                </div>

                <div className="pt-4 text-center">
                  <button
                    onClick={() => setUnfolded(true)}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-emerald hover:text-brand-pink transition-colors"
                  >
                    <span>Click to see how SalesMuse transforms this</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ) : (
              /* Transformed SalesMuse 3D Spatial Digital Proposal */
              <motion.div
                key="immersive-doc"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                {/* Multi-layer separated 3D cards */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                  {/* Card 1: Master Residence Photo & Curated Monograph */}
                  <div className="lg:col-span-5 rounded-3xl overflow-hidden bg-brand-forest text-brand-cream shadow-luxury border border-brand-travertine/30 flex flex-col justify-between group">
                    <div className="relative h-72 md:h-80 overflow-hidden">
                      <img
                        src={luxuryImages.cliffsideVilla}
                        alt="Belvedere Cliffside"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-forest via-brand-forest/20 to-transparent" />
                      <div className="absolute top-4 left-4 bg-brand-emerald text-brand-cream text-[11px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full border border-brand-travertine/40">
                        Interactive Spatial Tour
                      </div>
                      <div className="absolute bottom-4 left-6 right-6">
                        <span className="text-brand-travertine text-xs tracking-widest uppercase font-semibold">
                          AMALFI COAST • PRIVATE CLIFFSIDE
                        </span>
                        <h3 className="font-editorial text-3xl font-medium text-white">
                          The Belvedere Residence
                        </h3>
                      </div>
                    </div>

                    <div className="p-6 md:p-8 space-y-4">
                      <p className="text-sm text-brand-cream/80 leading-relaxed font-light">
                        Overlooking the infinite azure of the Tyrrhenian Sea, featuring a 280 sq.m private cliffside terrace, dedicated butler, and private jetty mooring.
                      </p>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {['Panoramic Sea Terrace', 'Dedicated Sommelier', 'Helipad Access', 'Heated Saltwater Plunge'].map((amenity) => (
                          <span
                            key={amenity}
                            className="text-xs px-3 py-1 rounded-full bg-brand-cream/10 text-brand-travertine border border-brand-travertine/20"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card 2: Interactive Experience Inclusions */}
                  <div className="lg:col-span-4 rounded-3xl overflow-hidden bg-white shadow-luxury border border-brand-travertine/40 flex flex-col justify-between p-6 md:p-8 space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-emerald">
                        Curated Excursions
                      </span>
                      <span className="text-[11px] font-medium bg-brand-pink/10 text-brand-pink px-2.5 py-0.5 rounded-full">
                        Client Selected
                      </span>
                    </div>

                    <div className="space-y-4">
                      {/* Add-on 1 */}
                      <div className="p-4 rounded-2xl bg-brand-cream/40 border border-brand-travertine/40 flex items-start gap-4">
                        <img
                          src="/assets/home/demo-riva-yacht.jpg"
                          alt="Riva Yacht"
                          loading="lazy"
                          decoding="async"
                          className="w-16 h-16 rounded-xl object-cover shadow-sm shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h5 className="font-editorial text-lg font-bold text-brand-forest">Riva 56' Rivale</h5>
                            <span className="font-semibold text-xs text-brand-emerald shrink-0">€4,800</span>
                          </div>
                          <p className="text-[11px] text-brand-forest/70 mt-1">
                            Capri Faraglioni private sunset cruise with champagne pairing.
                          </p>
                        </div>
                      </div>

                      {/* Add-on 2 */}
                      <div className="p-4 rounded-2xl bg-brand-cream/40 border border-brand-travertine/40 flex items-start gap-4">
                        <img
                          src="/assets/home/demo-cliffside-degustation.jpg"
                          alt="Dining"
                          loading="lazy"
                          decoding="async"
                          className="w-16 h-16 rounded-xl object-cover shadow-sm shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h5 className="font-editorial text-lg font-bold text-brand-forest">Cliffside Degustation</h5>
                            <span className="font-semibold text-xs text-brand-emerald shrink-0">Included</span>
                          </div>
                          <p className="text-[11px] text-brand-forest/70 mt-1">
                            7-course seasonal menu crafted by Resident Chef Antonio.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-brand-travertine/40">
                      <div className="flex items-center justify-between text-xs font-semibold text-brand-forest">
                        <span>Dynamic Proposal Value:</span>
                        <span className="font-editorial text-2xl text-brand-emerald font-bold">€25,800</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 3: Instant Interactive Booking & Client Experience */}
                  <div className="lg:col-span-3 rounded-3xl bg-brand-emerald text-brand-cream shadow-luxury p-6 md:p-8 flex flex-col justify-between border border-brand-travertine/30 relative overflow-hidden">
                    <div className="space-y-4">
                      <div className="w-10 h-10 rounded-full bg-brand-pink flex items-center justify-center text-white shadow-glow-pink">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <h4 className="font-editorial text-2xl md:text-3xl font-medium leading-snug">
                        Frictionless Conversion
                      </h4>
                      <p className="text-xs text-brand-cream/80 leading-relaxed font-light">
                        Clients explore options, compare suites, and secure high-value reservations seamlessly within their bespoke monograph.
                      </p>
                    </div>

                    <div className="space-y-3 pt-6">
                      <div className="flex items-center gap-2 text-xs text-brand-travertine">
                        <CheckCircle2 className="w-4 h-4 text-brand-pink" />
                        <span>Live Availability Confirmed</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-brand-travertine">
                        <CheckCircle2 className="w-4 h-4 text-brand-pink" />
                        <span>Instant Deposit Gateway</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-brand-travertine">
                        <CheckCircle2 className="w-4 h-4 text-brand-pink" />
                        <span>White-Glove Concierge Chat</span>
                      </div>

                      <div className="pt-4">
                        <div className="w-full bg-brand-pink text-white text-center py-2.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-glow-pink">
                          Proposal Confirmed
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
