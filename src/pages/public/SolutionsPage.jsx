import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Compass, ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { luxuryImages } from '../../data/mockData';

const HOTEL_CAPABILITIES = [
  {
    title: 'Rooms & Suites',
    desc: 'Showcase signature villas, penthouses, and coastal rooms with architectural layouts and sunlit ocean photography.',
    img: '/assets/solutions/solutions-hotel-rooms.jpg',
  },
  {
    title: 'Dining Experiences',
    desc: 'Present chef degustations, wine cellar verticals, and private cliffside terraces directly inside the enquiry dossier.',
   img: '/assets/solutions/solutions-hotel-dining.jpg',
  },
  {
    title: 'Spa & Wellness',
    desc: 'Highlight thermal cures, private hydrotherapy caves, and restorative multi-day wellness rituals.',
    img: '/assets/solutions/solutions-hotel-spa.jpg',
  },
  {
    title: 'Private Experiences',
    desc: 'Bundle Riva sunset crossings, private jetty departures, and bespoke coastal excursions seamlessly.',
    img: '/assets/solutions/solutions-hotel-private-experiences.jpg',
  },
  {
    title: 'Celebrations & Occasions',
    desc: 'Compose memorable proposals for milestone anniversaries, intimate weddings, and full-estate buyouts.',
    img: '/assets/solutions/solutions-hotel-celebrations.jpg',
  },
  {
    title: 'Premium Upgrades',
    desc: 'Empower guests to add helicopter arrivals, cellar tastings, or suite upgrades with live transparent totals.',
    img: '/assets/solutions/solutions-hotel-upgrades.jpg',
  },
];

const TRAVEL_CAPABILITIES = [
  {
    title: 'Destinations',
    desc: 'Tell the visual story of every coastline, island, and cultural enclave before the traveller boards.',
    img: '/assets/solutions/solutions-travel-destinations.jpg',
  },
  {
    title: 'Accommodation',
    desc: 'Curate boutique palazzos, cliffside villas, and private island residences across multi-stop journeys.',
    img: '/assets/solutions/solutions-travel-accommodation.jpg',
  },
  {
    title: 'Bespoke Itineraries',
    desc: 'Arrange multi-day chapters with effortless flow across sea transfers, land drives, and aviation hops.',
    img: '/assets/solutions/solutions-travel-itineraries.jpg',
  },
  {
    title: 'Activities & Experiences',
    desc: 'Present private museum openings, agronomist lunches, and volcanic sea expeditions with vivid context.',
    img: '/assets/solutions/solutions-travel-activities.jpg',
  },
  {
    title: 'Travel Packages',
    desc: 'Combine stays, transfers, and guided discoveries into cohesive, transparent package valuations.',
    img: '/assets/solutions/solutions-travel-packages.jpg',
  },
  {
    title: 'Premium Upgrades',
    desc: 'Offer twin-engine scenic helicopter crossings, after-hours palazzo galas, and onboard wellness specialists.',
    img: '/assets/solutions/solutions-travel-upgrades.jpg',
  },
];

export default function SolutionsPage({ initialTab = 'hotels', onOpenDemo }) {
  const [activeWorld, setActiveWorld] = useState(initialTab);
  const items = activeWorld === 'hotels' ? HOTEL_CAPABILITIES : TRAVEL_CAPABILITIES;

  return (
    <div className="bg-brand-cream text-brand-forest">
      {/* Editorial Hero */}
      <section className="relative pt-32 sm:pt-36 pb-20 md:pb-28 bg-brand-forest text-brand-cream overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={activeWorld === 'hotels' ? luxuryImages.cliffsideVilla : luxuryImages.amalfiCoast}
            alt="Luxury Hospitality & Travel"
            className="w-full h-full object-cover opacity-30 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-forest/85 via-brand-forest/75 to-brand-forest" />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-cream/15 border border-brand-travertine/30 text-brand-travertine text-xs font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-brand-pink" />
            <span>Tailored Industry Solutions</span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-medium text-white max-w-4xl leading-[1.06]">
            Two worlds of luxury.{' '}
            <span className="italic text-brand-travertine underline decoration-brand-pink decoration-2 underline-offset-8">
              One visual sales engine.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-brand-cream/85 font-light max-w-2xl leading-relaxed">
            Whether you represent an iconic coastal hotel or design bespoke multi-destination journeys, SalesMuse adapts its catalogue structure and storytelling to how your guests buy.
          </p>

          {/* World Switcher */}
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => setActiveWorld('hotels')}
              className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                activeWorld === 'hotels'
                  ? 'bg-brand-pink text-white shadow-glow-pink'
                  : 'bg-brand-cream/10 text-brand-cream border border-brand-travertine/30 hover:bg-brand-cream/20'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Hotels & Resorts</span>
            </button>

            <button
              onClick={() => setActiveWorld('travel')}
              className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                activeWorld === 'travel'
                  ? 'bg-brand-pink text-white shadow-glow-pink'
                  : 'bg-brand-cream/10 text-brand-cream border border-brand-travertine/30 hover:bg-brand-cream/20'
              }`}
            >
              <Compass className="w-4 h-4" />
              <span>Luxury Travel Brands</span>
            </button>
          </div>
        </div>
      </section>

      {/* Selected World Story & 6 Pillars */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-6 md:px-12 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white rounded-3xl p-8 md:p-12 shadow-luxury border border-brand-travertine/40">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-mono uppercase tracking-widest text-brand-pink font-bold">
              {activeWorld === 'hotels' ? 'For Hotels & Resorts' : 'For Bespoke Travel Brands'}
            </span>
            <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-medium text-brand-forest leading-tight">
              {activeWorld === 'hotels'
                ? 'Present suites, dining, wellness, and celebrations as an unforgettable invitation.'
                : 'Turn complex multi-destination itineraries into effortless visual chapters.'}
            </h2>
            <p className="text-sm sm:text-base text-brand-forest/75 font-light leading-relaxed">
              {activeWorld === 'hotels'
                ? 'Reservations directors, concierge teams, and celebration planners can compose visual proposals from their live suite and dining catalogue, elevating direct bookings and ancillary upgrade uptake.'
                : 'Travel designers and expedition curators unify destinations, accommodations, yacht charters, and curated activities into one interactive proposal clients love sharing.'}
            </p>
            <div className="space-y-2.5 pt-2">
              {(activeWorld === 'hotels'
                ? [
                    'Structured categories: Rooms, Suites, Dining, Spa, Experiences, Packages, Upgrades',
                    'Interactive customer upgrade toggles for transfers & private tastings',
                    'Dedicated brand typography and colour fidelity per property',
                  ]
                : [
                    'Structured categories: Destinations, Accommodation, Activities, Itineraries, Packages, Upgrades',
                    'Day-by-day chapter storytelling with rich destination photography',
                    'Clear core package valuation with optional aerial or sea upgrades',
                  ]
              ).map((point) => (
                <div key={point} className="flex items-start gap-2.5 text-sm text-brand-forest/85">
                  <Check className="w-4 h-4 text-brand-emerald shrink-0 mt-0.5" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                to={activeWorld === 'hotels' ? '/demos/hotel' : '/demos/travel'}
                className="inline-flex items-center gap-2 bg-brand-emerald text-brand-cream text-xs font-semibold uppercase tracking-wider px-6 py-3.5 rounded-full shadow-glow-emerald hover:bg-opacity-95 transition-all"
              >
                <span>
                  {activeWorld === 'hotels'
                    ? 'Explore Demo A: Luxury Hotel'
                    : 'Explore Demo B: Travel Brand'}
                </span>
                <ArrowUpRight className="w-4 h-4 text-brand-pink" />
              </Link>
              <Link
                to="/studio"
                className="inline-flex items-center gap-2 border border-brand-emerald text-brand-emerald text-xs font-semibold uppercase tracking-wider px-6 py-3.5 rounded-full hover:bg-brand-emerald/5 transition-all"
              >
                <span>Configure in Studio</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-xl border border-brand-travertine/40 relative">
              <img
               src={activeWorld === 'hotels' ? '/assets/home/hotels-resorts-hero.jpg' : '/assets/home/experience-catalogue-yacht.jpg'}
                alt={activeWorld === 'hotels' ? 'Luxury Suite' : 'Mediterranean Yacht'}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-forest/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-[11px] font-mono uppercase tracking-widest text-brand-travertine">
                  Interactive Sample Ready
                </p>
                <p className="font-editorial text-2xl">
                  {activeWorld === 'hotels' ? 'Villa Miramare Amalfi (Demo A)' : 'Aurelia Voyages Odyssey (Demo B)'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Visual Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl overflow-hidden border border-brand-travertine/40 shadow-sm hover:shadow-luxury transition-all group flex flex-col"
            >
              <div className="h-52 overflow-hidden relative">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>
              <div className="p-6 space-y-2 flex-1">
                <h3 className="font-editorial text-2xl font-bold text-brand-forest group-hover:text-brand-emerald transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-brand-forest/75 font-light leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Dual Demo Launch Banner */}
        <div className="rounded-3xl bg-brand-forest text-brand-cream p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-brand-travertine/30">
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-widest text-brand-pink font-semibold">
              Compare Both Experiences
            </p>
            <h3 className="font-editorial text-3xl text-white">
              Inspect both interactive customer-facing proposals.
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/demos/hotel"
              className="px-5 py-3 rounded-full bg-brand-cream text-brand-forest text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
            >
              Demo A: Hotel Proposal
            </Link>
            <Link
              to="/demos/travel"
              className="px-5 py-3 rounded-full bg-brand-emerald text-brand-cream border border-brand-travertine/30 text-xs font-bold uppercase tracking-wider hover:bg-opacity-90 transition-colors"
            >
              Demo B: Travel Proposal
            </Link>
            <button
              onClick={onOpenDemo}
              className="px-5 py-3 rounded-full bg-brand-pink text-white text-xs font-bold uppercase tracking-wider shadow-glow-pink"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
