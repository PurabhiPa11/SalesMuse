import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import { howItWorksSteps } from '../data/mockData';

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="how-it-works" className="relative py-20 sm:py-28 md:py-36 bg-brand-forest text-brand-cream overflow-hidden">
      {/* Lightweight Radial Ambient Glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[radial-gradient(circle,rgba(7,91,66,0.35)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[radial-gradient(circle,rgba(243,38,131,0.18)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-cream/10 border border-brand-travertine/20 text-brand-travertine text-xs font-semibold tracking-widest uppercase">
            <Compass className="w-3.5 h-3.5 text-brand-pink" />
            <span>The SalesMuse Protocol</span>
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl text-white font-medium leading-[1.06]">
            From the first enquiry to the{' '}
            <span className="italic text-brand-travertine underline decoration-brand-pink decoration-2 underline-offset-6">
              final experience.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-brand-cream/80 font-light leading-relaxed">
            An end-to-end intelligent sales journey designed specifically for ultra-luxury hospitality and bespoke expedition curators.
          </p>
        </div>

        {/* 4 Stages Progress Navigation */}
        <div className="mt-10 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {howItWorksSteps.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={step.step}
                onClick={() => setActiveStep(idx)}
                className={`text-left p-4 sm:p-5 rounded-2xl border transition-all relative overflow-hidden group ${
                  isActive
                    ? 'bg-brand-cream/15 border-brand-pink shadow-glow-pink'
                    : 'bg-brand-cream/5 border-brand-travertine/20 hover:border-brand-travertine/40'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute top-0 left-0 right-0 h-1 bg-brand-pink"
                  />
                )}
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`font-mono text-sm font-bold ${isActive ? 'text-brand-pink' : 'text-brand-travertine/60'}`}>
                    {step.step}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-brand-cream/10 text-brand-travertine truncate max-w-[140px]">
                    {step.badge}
                  </span>
                </div>
                <h4 className="font-editorial text-lg sm:text-xl font-bold text-white group-hover:text-brand-travertine transition-colors">
                  {step.title}
                </h4>
                <p className="text-xs text-brand-cream/60 mt-1 line-clamp-1">
                  {step.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Dynamic Visual Stage Showcase with Large Luxury Photography */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-brand-cream/5 rounded-3xl p-6 md:p-12 border border-brand-travertine/20 backdrop-blur-sm"
            >
              {/* Left Column: Stage Detail & Points */}
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-block bg-brand-emerald text-brand-cream text-xs font-mono font-bold px-3 py-1 rounded-md border border-brand-travertine/30">
                  STAGE {howItWorksSteps[activeStep].step}
                </div>

                <h3 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-medium text-white leading-tight">
                  {howItWorksSteps[activeStep].title}
                </h3>

                <p className="text-base text-brand-cream/85 font-light leading-relaxed">
                  {howItWorksSteps[activeStep].description}
                </p>

                <div className="space-y-3 pt-2">
                  {howItWorksSteps[activeStep].details.map((detail, i) => (
                    <div key={i} className="flex items-center gap-3 text-sm text-brand-travertine font-medium">
                      <CheckCircle2 className="w-4 h-4 text-brand-pink shrink-0" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex items-center gap-4">
                  <button
                    onClick={() => setActiveStep((prev) => (prev + 1) % 4)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white bg-brand-pink hover:bg-opacity-90 px-6 py-3 rounded-full shadow-glow-pink transition-all"
                  >
                    <span>{activeStep === 3 ? 'Back to Stage 01' : 'Next Stage'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs text-brand-travertine/70">
                    Step {activeStep + 1} of 4
                  </span>
                </div>
              </div>

              {/* Right Column: Full-Bleed Luxury Photographic Environment */}
              <div className="lg:col-span-7 relative">
                <div className="relative rounded-3xl overflow-hidden aspect-[16/10] md:aspect-[16/9] shadow-2xl border border-brand-travertine/30 group">
                  <img
                    src={howItWorksSteps[activeStep].image}
                    alt={howItWorksSteps[activeStep].title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-forest/90 via-brand-forest/20 to-transparent" />
                  
                  {/* Floating Architectural Badge */}
                  <div className="absolute top-6 right-6 bg-brand-forest/80 backdrop-blur-md px-4 py-2 rounded-full border border-brand-travertine/40 text-xs text-brand-cream font-medium">
                    Mediterranean Collection
                  </div>

                  {/* Stage Headline Inside Image */}
                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                    <div>
                      <p className="text-xs font-mono uppercase tracking-widest text-brand-pink font-semibold">
                        SalesMuse Spatial Engine
                      </p>
                      <h4 className="font-editorial text-2xl md:text-3xl text-white font-medium">
                        {howItWorksSteps[activeStep].subtitle}
                      </h4>
                    </div>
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
