// Curated High-Definition Luxury Hospitality & Mediterranean Photography
export const luxuryImages = {
  // Mediterranean coast & open ocean views
  oceanHero: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=2400&auto=format&fit=crop', // Open Mediterranean sea & cliffside
  amalfiCoast: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=2400&auto=format&fit=crop', // Positano & open sea
  aegeanSea: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=2400&auto=format&fit=crop', // Greek island architecture overlooking endless sea
  cliffsideVilla: 'https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?q=80&w=2400&auto=format&fit=crop', // Mediterranean terrace overlooking azure water

  // Architectural & suites
  mediterraneanArch: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000&auto=format&fit=crop', // Luxury resort terrace
  presidentialSuite: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2000&auto=format&fit=crop', // Suite with ocean vista
  cliffsideTerrace: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2000&auto=format&fit=crop', // Sunset sea terrace
  spaSanctuary: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2000&auto=format&fit=crop', // Luxury spa & wellness
  privateDining: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2000&auto=format&fit=crop', // Fine dining terrace by the sea
  yachtCharter: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d17?q=80&w=2000&auto=format&fit=crop', // Mediterranean yacht
  heliTransfer: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=2000&auto=format&fit=crop', // Helicopter arriving at coastline
  sunsetCove: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2400&auto=format&fit=crop', // Golden hour Mediterranean coastline
  bougainvilleaArch: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=2000&auto=format&fit=crop', // Tropical pink flowers & coastline

  // New dedicated Home page images
  stage1AssetCatalogue: '/assets/home/stage-1-asset-catalogue.jpg',
  stage2AIComposition: '/assets/home/stage-2-ai-composition.jpg',
  stage3CustomerExploration: '/assets/home/stage-3-customer-exploration.jpg',
  aiProposalSuite: '/assets/home/ai-proposal-suite.jpg',
  aiProposalYacht: '/assets/home/ai-proposal-yacht.jpg',
  experienceCatalogueYacht: '/assets/home/experience-catalogue-yacht.jpg',
};

// How It Works Steps
export const howItWorksSteps = [
  {
    step: '01',
    title: 'BRING YOUR WORLD',
    subtitle: 'Asset & Catalogue Sync',
    description: 'Connect your property PMS, upload master suites, approved imagery, bespoke excursions, seasonal tasting menus, and pricing rules into a unified visual vault.',
    image: luxuryImages.stage1AssetCatalogue,
    badge: 'Real-Time Sync',
    details: ['High-res HDR asset indexing', 'Multi-property suite taxonomy', 'Live rate & inventory hooks']
  },
  {
    step: '02',
    title: 'LET AI COMPOSE',
    subtitle: 'Intelligent Proposal Generation',
    description: 'When an ultra-high-net-worth enquiry arrives, SalesMuse AI analyses guest intent and curates a tailored digital dossier in seconds, calibrated to your exact brand tone.',
    image: luxuryImages.stage2AIComposition,
    badge: 'Generative AI Engine',
    details: ['Guest sentiment & preference parsing', 'Algorithmic room & experience pairings', 'Curated editorial copywriting']
  },
  {
    step: '03',
    title: 'LET CUSTOMERS EXPLORE',
    subtitle: 'Immersive Spatial Proposals',
    description: 'Clients receive an interactive 3D proposal that feels like an architectural monograph. They browse 360° suite views, select yacht charters, and tailor their stay in real time.',
    image: luxuryImages.stage3CustomerExploration,
    badge: 'Interactive Monograph',
    details: ['3D interactive flipbook & spatial layout', 'Interactive add-on experience basket', 'Multi-currency live recalculation']
  },
  {
    step: '04',
    title: 'TURN INTEREST INTO ACTION',
    subtitle: 'Instant Reservation & Deposit',
    description: 'Empower guests to lock in their dream itinerary directly inside the proposal. Real-time notifications alert your sales team the moment high-value selections are confirmed.',
    image: luxuryImages.cliffsideTerrace,
    badge: 'Conversion Velocity',
    details: ['One-click digital signature & deposit', 'Concierge handover notes sync', 'Automated sales performance analytics']
  }
];

// Product Showcase Features
export const showcaseFeatures = [
  {
    id: 'composer',
    label: 'AI Proposal Composer',
    tagline: 'Draft 7-figure bespoke proposals in 60 seconds.',
    description: 'Input guest briefs, family preferences, or celebration requirements. SalesMuse generates a tailored luxury digital book featuring curated accommodations, custom itineraries, and personalized concierge notes.',
    metrics: { speed: '12x Faster', conversion: '+38% Win Rate' },
    previewImage: luxuryImages.aiProposalSuite,
    interfaceDetails: {
      type: 'AI Generation Console',
      prompt: 'VIP Honeymoon — 5 Nights Capri Suite, Riva Yacht to Positano, Sunset Cliffside Degustation',
      generatedQuote: '€24,800',
      status: 'Ready for client review'
    }
  },
  {
    id: 'brand-studio',
    label: 'Brand Studio',
    tagline: 'Strict architectural fidelity to your brand guidelines.',
    description: 'Whether representing an ultra-minimalist Aman property, a vibrant Belmond palazzo, or a secluded private island, the styling engine guarantees font weight, spacing, and tone harmony.',
    metrics: { assets: '100% Brand-Compliant', typography: 'Editorial Precision' },
    previewImage: luxuryImages.aegeanSea,
    interfaceDetails: {
      type: 'Design System Engine',
      palette: ['#075B42', '#FFF1E3', '#F32683', '#17251F'],
      typography: 'Cormorant Garamond + Manrope',
      status: 'Active Guidelines Locked'
    }
  },
  {
    id: 'catalogue',
    label: 'Experience Catalogue',
    tagline: 'Turn ancillary excursions into your highest margin revenue.',
    description: 'Easily bundle helicopter transfers, private sommelier cellars, chartered catamarans, and wellness cures into interactive upgrade widgets with live availability.',
    metrics: { revenue: '+28% Ancillary Spend', uptake: '3.4 Add-ons / Booking' },
    previewImage: luxuryImages.experienceCatalogueYacht,
    interfaceDetails: {
      type: 'Bespoke Add-on Matrix',
      featuredAddon: 'Sunseeker 74ft Sunset Capri Cruise & Dom Pérignon Cellar',
      price: '€4,200',
      status: 'Live in proposal'
    }
  },
  {
    id: 'interactive',
    label: 'Interactive Proposals',
    tagline: 'Where static PDFs become living, high-conversion experiences.',
    description: 'Give decision-makers and high-net-worth clients a cinematic digital monograph they love sharing with family, complete with interactive day-by-day maps, video teasers, and room comparisons.',
    metrics: { engagement: '6.4 mins Avg. View Time', shareRate: '84% Shared with Partner' },
    previewImage: luxuryImages.cliffsideTerrace,
    interfaceDetails: {
      type: 'Client Visual Experience',
      viewMode: '3D Spatial Monograph',
      depositStatus: 'Instant Payment Gateway Active',
      status: 'Shared with client'
    }
  }
];

// Brand Intelligence Switcher
export const brandIdentities = [
  {
    id: 'amalfi',
    name: 'Il Pellicano & Cliffside Amalfi',
    tag: 'Mediterranean Haute Luxury',
    font: 'Cormorant Garamond',
    fontClass: 'font-serif',
    accentColor: '#075B42',
    accentName: 'Emerald Green & Travertine',
    bgTone: '#FFF1E3',
    heroImage: luxuryImages.amalfiCoast,
    proposalTitle: 'Estate di Capri — Private Cliffside Monograph',
    guest: 'Lord & Lady Harrington',
    dates: 'July 14 – 21',
    value: '€38,500'
  },
  {
    id: 'st-moritz',
    name: 'The Engadin Cresta Club',
    tag: 'Alpine Modernist & High Altitude',
    font: 'Manrope',
    fontClass: 'font-sans',
    accentColor: '#17251F',
    accentName: 'Deep Forest & Slate Silver',
    bgTone: '#EFE5D9',
    heroImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2000&auto=format&fit=crop',
    proposalTitle: 'Winter Equinox — Private Chalet & Heli-Skiing',
    guest: 'The Kensington Family Office',
    dates: 'January 10 – 17',
    value: 'CHF 62,000'
  },
  {
    id: 'kyoto',
    name: 'Aman Kyoto Sanctuary',
    tag: 'Zen Minimalist & Hinoki Wood',
    font: 'Cormorant Garamond',
    fontClass: 'font-serif',
    accentColor: '#F32683',
    accentName: 'Sakura Rose & Charcoal',
    bgTone: '#FAF6F0',
    heroImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2000&auto=format&fit=crop',
    proposalTitle: 'Komorebi — Tea Pavilion & Hot Springs Retreat',
    guest: 'Dr. Akira & Elena Tanaka',
    dates: 'April 02 – 09',
    value: '¥4,800,000'
  }
];
