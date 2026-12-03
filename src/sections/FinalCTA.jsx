import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { luxuryImages } from '../data/mockData';

export default function FinalCTA({ onOpenDemo }) {
  return (
    <section className="relative py-24 sm:py-32 md:py-44 overflow-hidden bg-brand-forest text-brand-cream">
      {/* Cinematic Full-Bleed Mediterranean Ocean & Sunset Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={luxuryImages.oceanHero}
          alt="Mediterranean Ocean Vista"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover opacity-35 scale-105 transition-transform duration-700"
        />
        {/* Editorial Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-forest via-brand-forest/75 to-brand-forest/90" />
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 text-center relative z-10 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cream/15 backdrop-blur-md border border-brand-travertine/30 text-brand-travertine text-xs font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-brand-pink" />
            <span>The New Standard in Luxury Sales</span>
          </div>

          {/* Final Headline */}
          <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.05] text-white max-w-4xl mx-auto">
            Make your next proposal{' '}
            <span className="italic text-brand-travertine underline decoration-brand-pink decoration-2 underline-offset-8">
              unforgettable.
            </span>
          </h2>

          {/* Supporting Text */}
          <p className="text-base sm:text-lg md:text-xl text-brand-cream/85 font-light leading-relaxed max-w-2xl mx-auto">
            Give your customers more than information. Give them something worth exploring.
          </p>

          {/* Action Button */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenDemo}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-brand-pink hover:bg-opacity-90 text-white text-sm font-semibold uppercase tracking-widest px-9 py-4 rounded-full shadow-glow-pink transition-all transform hover:-translate-y-0.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>Get a Personalised Demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Social Proof Marks */}
          <div className="pt-8 flex flex-wrap items-center justify-center gap-8 text-xs text-brand-travertine/80 border-t border-brand-travertine/20 max-w-xl mx-auto">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand-emerald" />
              <span>Enterprise PMS & CRM Integration</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-brand-pink fill-brand-pink" />
              <span>Tailored for Relais & Châteaux / LHW</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
