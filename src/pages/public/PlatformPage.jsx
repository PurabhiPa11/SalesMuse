import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Palette,
  Compass,
  Layers,
  SlidersHorizontal,
  Share2,
  ArrowUpRight,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { luxuryImages } from '../../data/mockData';

const CAPABILITIES = [
  {
    id: 'ai-composer',
    icon: Sparkles,
    eyebrow: '01 / Generative Architecture',
    title: 'AI Proposal Composer',
    summary:
      'Turn guest briefs and trip requirements into structured, brand-aligned visual proposals in seconds — grounded strictly in your real property catalogue.',
    bullets: [
      'Parse guest dates, party size, occasions, and culinary or excursion preferences',
      'Compose structured narratives using only verified catalogue suites, packages, and pricing',
      'Edit every section, welcome message, and line item prior to client delivery',
    ],
    image: luxuryImages.aiProposalSuite,
    previewBadge: 'Drafts from Live Catalogue',
  },
  {
    id: 'brand-studio',
    icon: Palette,
    eyebrow: '02 / Visual Identity Fidelity',
    title: 'Brand Studio',
    summary:
      'Ensure every proposal mirrors the architectural tone, typography, colour palette, and editorial layout of your hotel or travel house.',
    bullets: [
      'Configure primary colours, cream/dark surfaces, accent hues, and editorial font pairings',
      'Choose cover styles, asymmetric magazine frames, and signature hero photography',
      'Preview brand updates live across customer-facing spreads before publishing',
    ],
    image: luxuryImages.aegeanSea,
    previewBadge: 'Live Style Engine',
  },
  {
    id: 'experience-catalogue',
    icon: Compass,
    eyebrow: '03 / Structured Inventory',
    title: 'Experience Catalogue',
    summary:
      'Organise rooms, suites, dining rituals, thermal spa treatments, destinations, and private charters in one visual repository.',
    bullets: [
      'Dedicated taxonomies for Hotels & Resorts and Bespoke Travel Brands',
      'Store editorial photography, rich descriptions, categories, and transparent pricing',
      'Tag high-margin private transfers, yacht charters, and cellar tastings as optional upgrades',
    ],
    image: luxuryImages.experienceCatalogueYacht,
    previewBadge: 'Hotels & Travel Taxonomies',
  },
  {
    id: 'interactive-proposals',
    icon: Layers,
    eyebrow: '04 / Editorial Client Experience',
    title: 'Interactive Proposals',
    summary:
      'Deliver living digital monographs instead of static PDF attachments — designed to feel like an invitation to step inside the experience.',
    bullets: [
      'Full-bleed destination photography paired with editorial Cormorant Garamond typography',
      'Clear chapter breakdown across accommodation, dining, wellness, and curated activities',
      'Responsive across desktop, tablet, and mobile so partners can review effortlessly',
    ],
   	image: luxuryImages.cliffsideTerrace,
    previewBadge: 'Shareable Web Monographs',
  },
  {
    id: 'customer-customisation',
    icon: SlidersHorizontal,
    eyebrow: '05 / Self-Service Upsell',
    title: 'Customer Customisation',
    summary:
      'Invite guests to actively shape their stay by exploring optional upgrades and watching pricing update with total transparency.',
    bullets: [
      'One-click selection for helicopter arrivals, private tastings, and extended charters',
      'Real-time pricing recalculation separated cleanly between core inclusions and upgrades',
      'Optional guest notes and special requests captured alongside selections',
    ],
    image: '/assets/platform/platform-customer-customisation.jpg',
    previewBadge: 'Interactive Upgrade Selection',
  },
  {
    id: 'sharing-management',
    icon: Share2,
    eyebrow: '06 / Conversion Workflow',
    title: 'Proposal Sharing & Enquiry Management',
    summary:
      'Publish unique shareable routes for every client enquiry and capture confirmed selections directly inside SalesMuse Studio.',
    bullets: [
      'Generate dedicated customer-facing links (e.g. /p/sample-proposal)',
      'Capture customer selections and enquiries directly into your Studio workspace',
      'Designed for seamless future integration with PMS, CRM, and email pipelines',
    ],
    image: '/assets/platform/platform-proposal-sharing.jpg',
    previewBadge: 'Studio Sync Ready',
  },
];

export default function PlatformPage({ onOpenDemo }) {
  return (
    <div className="bg-brand-cream text-brand-forest">
      {/* Editorial Hero */}
      <section className="relative pt-32 sm:pt-36 pb-20 md:pb-28 bg-brand-forest text-brand-cream overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={luxuryImages.oceanHero}
            alt="Mediterranean Ocean Horizon"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-forest/85 via-brand-forest/75 to-brand-forest" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-cream/15 border border-brand-travertine/30 text-brand-travertine text-xs font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-brand-pink" />
            <span>The SalesMuse Platform</span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-white max-w-4xl leading-[1.05]">
            Where AI intelligence meets{' '}
            <span className="italic text-brand-travertine underline decoration-brand-pink decoration-2 underline-offset-8">
              Mediterranean editorial craft.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-brand-cream/85 font-light max-w-2xl leading-relaxed">
            Explore the six interconnected modules that transform hospitality enquiries from flat PDF quotations into interactive, revenue-driving customer proposals.
          </p>

          <div className="pt-2 flex flex-wrap gap-4">
            <Link
              to="/studio"
              className="inline-flex items-center gap-2 bg-brand-pink text-white text-xs font-semibold uppercase tracking-widest px-7 py-3.5 rounded-full shadow-glow-pink hover:bg-opacity-95 transition-all"
            >
              <span>Launch SalesMuse Studio</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/demos/hotel"
              className="inline-flex items-center gap-2 bg-brand-cream text-brand-forest text-xs font-semibold uppercase tracking-widest px-7 py-3.5 rounded-full hover:bg-white transition-all"
            >
              <span>Explore Live Sample Proposal</span>
              <ArrowRight className="w-4 h-4 text-brand-emerald" />
            </Link>
          </div>
        </div>
      </section>

      {/* Six Capabilities Alternating Editorial Showcase */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-6 md:px-12 space-y-24">
        {CAPABILITIES.map((cap, idx) => {
          const Icon = cap.icon;
          const reversed = idx % 2 === 1;
          return (
            <div
              key={cap.id}
              id={cap.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div className={`lg:col-span-6 space-y-5 ${reversed ? 'lg:order-2' : ''}`}>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-brand-emerald font-bold">
                  <Icon className="w-4 h-4 text-brand-pink" />
                  <span>{cap.eyebrow}</span>
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-medium text-brand-forest leading-tight">
                  {cap.title}
                </h2>
                <p className="text-base text-brand-forest/75 font-light leading-relaxed">
                  {cap.summary}
                </p>
                <ul className="space-y-3 pt-2">
                  {cap.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-brand-forest/85">
                      <CheckCircle2 className="w-4 h-4 text-brand-pink shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                <div className="relative rounded-3xl overflow-hidden shadow-luxury border border-brand-travertine/50 bg-brand-forest group">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={cap.image}
                      alt={cap.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-forest/90 via-brand-forest/20 to-transparent pointer-events-none" />
                  <div className="absolute top-5 left-5 bg-brand-cream/95 text-brand-forest text-[11px] font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full">
                    {cap.previewBadge}
                  </div>
                  <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-brand-cream">
                    <div>
                      <p className="text-[10px] font-mono uppercase tracking-widest text-brand-travertine">
                        SalesMuse Module
                      </p>
                      <p className="font-editorial text-2xl font-medium">{cap.title}</p>
                    </div>
                    <Link
                      to="/studio"
                      className="px-4 py-2 rounded-full bg-brand-pink text-white text-xs font-semibold uppercase tracking-wider hover:bg-opacity-90 transition-colors"
                    >
                      Open in Studio
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Bottom Interactive Demos Strip */}
      <section className="bg-brand-forest text-brand-cream py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-brand-pink font-semibold">
              Experience It Yourself
            </p>
            <h3 className="font-editorial text-3xl sm:text-4xl font-medium text-white">
              Step inside a live customer proposal or configure your own in Studio.
            </h3>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/demos/hotel"
              className="px-6 py-3.5 rounded-full bg-brand-cream text-brand-forest text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
            >
              Demo A: Luxury Hotel
            </Link>
            <Link
              to="/demos/travel"
              className="px-6 py-3.5 rounded-full bg-brand-emerald text-brand-cream border border-brand-travertine/30 text-xs font-bold uppercase tracking-wider hover:bg-opacity-90 transition-colors"
            >
              Demo B: Travel Brand
            </Link>
            <button
              onClick={onOpenDemo}
              className="px-6 py-3.5 rounded-full bg-brand-pink text-white text-xs font-bold uppercase tracking-wider shadow-glow-pink hover:bg-opacity-95 transition-colors"
            >
              Request Walkthrough
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
