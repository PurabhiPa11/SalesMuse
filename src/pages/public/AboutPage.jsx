import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Compass, Layers, Palette } from 'lucide-react';
import { luxuryImages } from '../../data/mockData';

export default function AboutPage({ onOpenDemo }) {
  return (
    <div className="bg-brand-cream text-brand-forest">
      {/* Editorial Hero */}
      <section className="relative pt-32 sm:pt-36 pb-20 md:pb-28 bg-brand-forest text-brand-cream overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={luxuryImages.sunsetCove}
            alt="Mediterranean Coastline"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-forest/85 via-brand-forest/75 to-brand-forest" />
        </div>

        <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-cream/15 border border-brand-travertine/30 text-brand-travertine text-xs font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-brand-pink" />
            <span>About SalesMuse</span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-medium text-white leading-[1.06]">
            Elevating how luxury hospitality and travel are{' '}
            <span className="italic text-brand-travertine underline decoration-brand-pink decoration-2 underline-offset-8">
              imagined and sold.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-brand-cream/85 font-light leading-relaxed max-w-3xl">
            SalesMuse exists to bridge an extraordinary gap: luxury hotels and bespoke travel houses invest deeply in physical craft, service, and atmosphere — yet their sales proposals often arrive as static, uninspiring documents.
          </p>
        </div>
      </section>

      {/* Core Narrative Pillars */}
      <section className="py-20 md:py-28 max-w-6xl mx-auto px-6 md:px-12 space-y-20">
        {/* The Gap */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-mono uppercase tracking-widest text-brand-emerald font-bold">
              01 / Why SalesMuse Exists
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-brand-forest">
              Static documents flatten extraordinary experiences.
            </h2>
            <p className="text-base text-brand-forest/75 font-light leading-relaxed">
              When a discerning guest enquires about a cliffside suite, private yacht crossing, or multi-destination journey, they are evaluating atmosphere, emotion, and trust. Traditional PDFs and plain-text quotes strip away architectural depth, force guests to hunt for visuals elsewhere, and make personalisation slow for sales teams.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-3xl overflow-hidden shadow-luxury border border-brand-travertine/50 aspect-[16/10]">
              <img
                src={luxuryImages.cliffsideVilla}
                alt="Mediterranean Stone Terrace"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Three Foundations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-3xl p-8 border border-brand-travertine/40 shadow-sm space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-brand-emerald/10 flex items-center justify-center text-brand-emerald">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="font-editorial text-2xl font-bold text-brand-forest">
              Interactive Visual Storytelling
            </h3>
            <p className="text-sm text-brand-forest/75 font-light leading-relaxed">
              Transforming enquiries into living monographs where accommodation, culinary rituals, and bespoke excursions are explored intuitively.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-brand-travertine/40 shadow-sm space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-brand-pink/10 flex items-center justify-center text-brand-pink">
              <Palette className="w-5 h-5" />
            </div>
            <h3 className="font-editorial text-2xl font-bold text-brand-forest">
              Design & Brand Discipline
            </h3>
            <p className="text-sm text-brand-forest/75 font-light leading-relaxed">
              Combining editorial typography, curated photography, and strict brand identity controls so every proposal honors the property’s heritage.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-brand-travertine/40 shadow-sm space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-brand-emerald/10 flex items-center justify-center text-brand-emerald">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-editorial text-2xl font-bold text-brand-forest">
              AI Grounded in Reality
            </h3>
            <p className="text-sm text-brand-forest/75 font-light leading-relaxed">
              Using structured AI composition to assemble drafts rapidly from a business’s actual catalogue — preserving accuracy without sacrificing speed.
            </p>
          </div>
        </div>

        {/* Long-Term Vision */}
        <div className="rounded-3xl bg-brand-forest text-brand-cream p-8 sm:p-12 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-brand-travertine/30">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-brand-pink font-semibold">
              Long-Term Vision
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-white">
              Setting the visual standard for hospitality and travel sales.
            </h2>
            <p className="text-sm sm:text-base text-brand-cream/80 font-light leading-relaxed">
              Our vision is a connected platform where hospitality teams manage their visual world in SalesMuse Studio, compose tailored proposals in moments, and deliver spatial, interactive experiences directly to guests — turning every enquiry into the beginning of the journey itself.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3">
            <Link
              to="/studio"
              className="inline-flex items-center justify-center gap-2 bg-brand-pink text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-full shadow-glow-pink"
            >
              <span>Explore SalesMuse Studio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={onOpenDemo}
              className="inline-flex items-center justify-center gap-2 bg-brand-cream text-brand-forest text-xs font-bold uppercase tracking-wider px-6 py-3.5 rounded-full hover:bg-white transition-colors"
            >
              <span>Request a Demo</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
