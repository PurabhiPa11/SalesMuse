import { luxuryImages } from '../data/mockData';
import { DEMO_PROPOSALS } from '../data/demoProposals';

const STORAGE_KEY = 'salesmuse_studio_workspace_v1';

export const HOTEL_CATEGORIES = [
  'Rooms',
  'Suites',
  'Dining',
  'Spa',
  'Experiences',
  'Packages',
  'Upgrades',
];

export const TRAVEL_CATEGORIES = [
  'Destinations',
  'Accommodation',
  'Activities',
  'Itineraries',
  'Packages',
  'Upgrades',
];

export const DEFAULT_MEDIA_LIBRARY = [
  { id: 'm1', title: 'Mediterranean Open Ocean Vista', category: 'Coastline', url: luxuryImages.oceanHero },
  { id: 'm2', title: 'Amalfi Cliffside Headland', category: 'Destination', url: luxuryImages.amalfiCoast },
  { id: 'm3', title: 'Aegean Sea & Whitewashed Arches', category: 'Architecture', url: luxuryImages.aegeanSea },
  { id: 'm4', title: 'Cliffside Villa Stone Terrace', category: 'Architecture', url: '/assets/studio/media-library/media-cliffside-villa-terrace.jpg' },
  { id: 'm5', title: 'Panoramic Ocean Suite', category: 'Suites', url: '/assets/studio/media-library/media-panoramic-ocean-suite.jpg' },
  { id: 'm6', title: 'Sunset Seafront Terrace', category: 'Dining', url: '/assets/studio/media-library/media-sunset-seafront-terrace.jpg' },
  { id: 'm7', title: 'Private Wellness Sanctuary', category: 'Spa', url: luxuryImages.spaSanctuary },
  { id: 'm8', title: 'Cliffside Degustation Dining', category: 'Dining', url: '/assets/studio/media-library/media-cliffside-degustation-dining.jpg' },
  { id: 'm9', title: 'Mediterranean Yacht Charter', category: 'Experiences', url: '/assets/studio/media-library/media-mediterranean-yacht-charter.jpg' },
  { id: 'm10', title: 'Coastal Helicopter Transfer', category: 'Transfers', url: '/assets/studio/media-library/media-coastal-helicopter-transfer.jpg' },
  { id: 'm11', title: 'Golden Hour Coastline Cove', category: 'Coastline', url: luxuryImages.sunsetCove },
  { id: 'm12', title: 'Bougainvillea Coastal Arch', category: 'Architecture', url: luxuryImages.bougainvilleaArch },
];

export const DEFAULT_HOTEL_CATALOGUE = [
  {
    id: 'cat-h1',
    category: 'Suites',
    title: 'The Belvedere Panorama Suite',
    subtitle: '240 sq.m Cliffside Residence • Open Ocean Horizon',
    description: 'Sunlit travertine master suite overlooking the Tyrrhenian horizon with private terrace and dedicated butler.',
    price: 2900,
    unit: 'per night',
    image: '/assets/studio/experience-catalogue/catalogue-belvedere-suite.jpg',
    isUpgrade: false,
  },
  {
    id: 'cat-h2',
    category: 'Rooms',
    title: 'Travertine Seafront Deluxe Room',
    subtitle: '65 sq.m • Arched Sea Balcony',
    description: 'Handcrafted Mediterranean limestone interiors opening onto a private juliet balcony above the sea.',
    price: 1150,
    unit: 'per night',
    image: '/assets/studio/experience-catalogue/catalogue-seafront-room.jpg',
    isUpgrade: false,
  },
  {
    id: 'cat-h3',
    category: 'Dining',
    title: 'Terrazza Limonaia Tasting Menu',
    subtitle: '7-Course Coastal Degustation for Two',
    description: 'Seasonal coastal tasting menu under fragrant lemon trees paired with southern Italian vintages.',
    price: 680,
    unit: 'per evening',
    image: '/assets/studio/experience-catalogue/catalogue-tasting-menu.jpg',
    isUpgrade: false,
  },
  {
    id: 'cat-h4',
    category: 'Spa',
    title: 'Limestone Sea-Cave Thermal Ritual',
    subtitle: '90-Min Private Sanctuary & Botanical Massage',
    description: 'Mineral thermal immersion carved into the coastal rock with organic rosemary and citrus infusions.',
    price: 520,
    unit: 'per couple',
    image: '/assets/studio/experience-catalogue/catalogue-thermal-ritual.jpg',
    isUpgrade: false,
  },
  {
    id: 'cat-h5',
    category: 'Experiences',
    title: "Riva 56' Rivale Sunset Cruise",
    subtitle: 'Half-Day Private Yacht Charter to Capri',
    description: 'Depart directly from the private jetty to explore hidden coves with vintage aperitivo onboard.',
    price: 2850,
    unit: 'per charter',
    image: '/assets/studio/experience-catalogue/catalogue-sunset-cruise.jpg',
    isUpgrade: false,
  },
  {
    id: 'cat-h6',
    category: 'Upgrades',
    title: 'Twin-Engine Helipad Arrival',
    subtitle: 'Direct 14-Minute Coastal Flight from Naples',
    description: 'Seamless private aviation transfer landing directly at the property helipad.',
    price: 2800,
    unit: 'one-way upgrade',
    image: '/assets/studio/experience-catalogue/catalogue-helipad-arrival.jpg',
    isUpgrade: true,
  },
];

export const DEFAULT_TRAVEL_CATALOGUE = [
  {
    id: 'cat-t1',
    category: 'Destinations',
    title: 'Positano & Amalfi Headlands Chapter',
    subtitle: '3 Nights • Coastal Cliffs & Private Groves',
    description: 'Private chauffeured arrival, secluded coastal trails, and terraced seaside dining.',
    price: 4200,
    unit: 'per chapter',
    image: luxuryImages.amalfiCoast,
    isUpgrade: false,
  },
  {
    id: 'cat-t2',
    category: 'Accommodation',
    title: 'Private Mediterranean Palazzo Suite',
    subtitle: 'Capri Heritage Residence • Sea Terrace',
    description: 'Two-bedroom heritage palazzo suite perched high above Marina Piccola.',
    price: 3800,
    unit: 'per night',
    image: luxuryImages.aegeanSea,
    isUpgrade: false,
  },
  {
    id: 'cat-t3',
    category: 'Activities',
    title: 'Crewed 68ft Catamaran Island Hopping',
    subtitle: 'Panarea & Stromboli Volcanic Coast',
    description: 'Private yacht crew and onboard chef exploring the Aeolian archipelago.',
    price: 5400,
    unit: 'per 2 days',
    image: luxuryImages.yachtCharter,
    isUpgrade: false,
  },
  {
    id: 'cat-t4',
    category: 'Packages',
    title: 'After-Hours Cultural & Ravello Package',
    subtitle: 'Private Villa Cimbrone Access & String Trio',
    description: 'Exclusive evening access to historic coastal gardens with private musical accompaniment.',
    price: 3900,
    unit: 'per experience',
    image: luxuryImages.privateDining,
    isUpgrade: true,
  },
  {
    id: 'cat-t5',
    category: 'Upgrades',
    title: 'Scenic Helicopter Island Crossing',
    subtitle: 'Twin-Engine Flight Over Bay of Naples',
    description: 'Skip ferry transit with a direct aerial crossing between Positano and Capri or Panarea.',
    price: 4200,
    unit: 'flight upgrade',
    image: luxuryImages.heliTransfer,
    isUpgrade: true,
  },
];

function buildInitialWorkspace() {
  return {
    businessProfile: {
      onboarded: false,
      type: 'hotel',
      businessName: 'Villa Miramare Sanctuary (Demo Workspace)',
      location: 'Amalfi Coast, Italy',
      tagline: 'Mediterranean Cliffside Hospitality',
      description: 'Sample workspace pre-populated with Mediterranean luxury hospitality catalogue items.',
      highlights: ['Cliffside Master Suites', 'Coastal Gastronomy', 'Thermal Spa', 'Private Jetty Charters'],
    },
    brandConfig: {
      logoMode: 'salesmuse',
      customLogoUrl: '/assets/logo/salesmuse-logo.png',
      primaryColor: '#075B42',
      backgroundColor: '#FFF1E3',
      accentColor: '#F32683',
      darkColor: '#17251F',
      travertineColor: '#DCC8AD',
      displayFont: 'Cormorant Garamond',
      bodyFont: 'Manrope',
      visualStyle: 'Mediterranean Editorial',
      coverDesign: 'Arch Frame',
      layoutPreset: 'Asymmetric Magazine',
      heroPhotography: luxuryImages.cliffsideVilla,
    },
    catalogue: DEFAULT_HOTEL_CATALOGUE,
    mediaLibrary: DEFAULT_MEDIA_LIBRARY,
    proposals: [
      {
        id: 'prop-sample-1',
        slug: 'sample-proposal',
        isSampleDemo: true,
        status: 'Published',
        createdAt: 'Sample Template',
        businessType: 'hotel',
        clientName: 'Lady Eleanor Vance',
        clientEmail: 'sample-client@example.com',
        dates: 'August 12 – August 17 (Sample)',
        guests: '2 Guests',
        title: 'Amalfi Summer Sanctuary — Bespoke Stay',
        subtitle: 'Five curated nights of coastal architecture, private dining, and Tyrrhenian voyages.',
        welcomeTitle: 'Welcome to your tailored Mediterranean stay',
        welcomeNote:
          'Prepared from our sample hospitality catalogue. Explore your residence, dining experience, and optional helicopter arrival below.',
        coverImage: luxuryImages.cliffsideVilla,
        brand: {
          name: 'Villa Miramare Sanctuary',
          tagline: 'Mediterranean Cliffside Hospitality (Sample)',
          primaryColor: '#075B42',
          accentColor: '#F32683',
          backgroundColor: '#FFF1E3',
          darkColor: '#17251F',
          displayFont: 'Cormorant Garamond',
          logoUrl: '/assets/logo/salesmuse-logo.png',
        },
        sections: [
          {
            id: 'cat-h1',
            category: 'Suites',
            title: 'The Belvedere Panorama Suite',
            subtitle: '240 sq.m Cliffside Residence • Open Ocean Horizon',
            description: 'Sunlit travertine master suite overlooking the Tyrrhenian horizon with private terrace and dedicated butler.',
            image: '/assets/studio/experience-catalogue/catalogue-belvedere-suite.jpg',
            highlights: ['Open Ocean Horizon', 'Private Butler Service'],
            includedPrice: 14500,
            priceLabel: '5 Nights × €2,900 (Sample)',
          },
          {
            id: 'cat-h3',
            category: 'Dining',
            title: 'Terrazza Limonaia Tasting Menu',
            subtitle: '7-Course Coastal Degustation for Two',
            description: 'Seasonal coastal tasting menu under fragrant lemon trees paired with southern Italian vintages.',
            image: '/assets/studio/experience-catalogue/catalogue-tasting-menu.jpg',
            highlights: ['Sommelier Pairing', 'Lemon Pergola Setting'],
            includedPrice: 680,
            priceLabel: 'Curated Dining (Sample)',
          },
          {
            id: 'cat-h5',
            category: 'Experiences',
            title: "Riva 56' Rivale Sunset Cruise",
            subtitle: 'Half-Day Private Yacht Charter to Capri',
            description: 'Depart directly from the private jetty to explore hidden coves with vintage aperitivo onboard.',
            image: '/assets/studio/experience-catalogue/catalogue-sunset-cruise.jpg',
            highlights: ['Private Captain', 'Direct Jetty Departure'],
            includedPrice: 2850,
            priceLabel: 'Private Sea Charter (Sample)',
          },
        ],
        upgrades: [
          {
            id: 'cat-h6',
            title: 'Twin-Engine Helipad Arrival',
            category: 'Upgrades',
            description: 'Seamless private aviation transfer landing directly at the property helipad.',
            image: '/assets/studio/experience-catalogue/catalogue-helipad-arrival.jpg',
            price: 2800,
          },
        ],
      },
    ],
    customerEnquiries: [
      {
        id: 'enq-sample-1',
        proposalSlug: 'sample-proposal',
        proposalTitle: 'Amalfi Summer Sanctuary — Bespoke Stay',
        clientName: 'Lady Eleanor Vance (Sample)',
        clientEmail: 'sample-client@example.com',
        selectedUpgradeTitles: ['Twin-Engine Helipad Arrival'],
        totalValue: 20830,
        notes: 'Sample customer enquiry entry demonstrating Studio enquiry tracking.',
        timestamp: 'Sample Demo Data',
        isSample: true,
      },
    ],
  };
}

export function loadWorkspace() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = buildInitialWorkspace();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      return initial;
    }
    const workspace = JSON.parse(raw);

const sampleProposalImages = {
  'cat-h1': '/assets/studio/experience-catalogue/catalogue-belvedere-suite.jpg',
  'cat-h3': '/assets/studio/experience-catalogue/catalogue-tasting-menu.jpg',
  'cat-h5': '/assets/studio/experience-catalogue/catalogue-sunset-cruise.jpg',
  'cat-h6': '/assets/studio/experience-catalogue/catalogue-helipad-arrival.jpg',
};

if (Array.isArray(workspace.proposals)) {
  workspace.proposals = workspace.proposals.map((proposal) => {
    if (proposal.id !== 'prop-sample-1') return proposal;

    return {
      ...proposal,
      sections: proposal.sections.map((section) =>
        sampleProposalImages[section.id]
          ? { ...section, image: sampleProposalImages[section.id] }
          : section
      ),
      upgrades: proposal.upgrades.map((upgrade) =>
        sampleProposalImages[upgrade.id]
          ? { ...upgrade, image: sampleProposalImages[upgrade.id] }
          : upgrade
      ),
    };
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
}


if (workspace.businessProfile?.type === 'hotel' && Array.isArray(workspace.catalogue)) {
  const catalogueImages = {
    'cat-h1': '/assets/studio/experience-catalogue/catalogue-belvedere-suite.jpg',
    'cat-h2': '/assets/studio/experience-catalogue/catalogue-seafront-room.jpg',
    'cat-h3': '/assets/studio/experience-catalogue/catalogue-tasting-menu.jpg',
    'cat-h4': '/assets/studio/experience-catalogue/catalogue-thermal-ritual.jpg',
    'cat-h5': '/assets/studio/experience-catalogue/catalogue-sunset-cruise.jpg',
    'cat-h6': '/assets/studio/experience-catalogue/catalogue-helipad-arrival.jpg',
  };

  workspace.catalogue = workspace.catalogue.map((item) =>
    catalogueImages[item.id]
      ? { ...item, image: catalogueImages[item.id] }
      : item
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
}
if (Array.isArray(workspace.mediaLibrary)) {
  const mediaLibraryImages = {
    m4: '/assets/studio/media-library/media-cliffside-villa-terrace.jpg',
    m5: '/assets/studio/media-library/media-panoramic-ocean-suite.jpg',
    m6: '/assets/studio/media-library/media-sunset-seafront-terrace.jpg',
    m8: '/assets/studio/media-library/media-cliffside-degustation-dining.jpg',
    m9: '/assets/studio/media-library/media-mediterranean-yacht-charter.jpg',
    m10: '/assets/studio/media-library/media-coastal-helicopter-transfer.jpg',
  };

  workspace.mediaLibrary = workspace.mediaLibrary.map((item) =>
    mediaLibraryImages[item.id]
      ? { ...item, url: mediaLibraryImages[item.id] }
      : item
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
}

return workspace;
  } catch {
    return buildInitialWorkspace();
  }
}

export function saveWorkspace(workspace) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace));
  } catch {
    // Ignore storage quota errors cleanly in browser preview
  }
  return workspace;
}

export function resetWorkspace() {
  const initial = buildInitialWorkspace();
  saveWorkspace(initial);
  return initial;
}

export function getDefaultCatalogueForType(type) {
  return type === 'travel'
    ? DEFAULT_TRAVEL_CATALOGUE.map((i) => ({ ...i }))
    : DEFAULT_HOTEL_CATALOGUE.map((i) => ({ ...i }));
}

export function findProposalBySlug(slug) {
  if (slug === 'demo-hotel') return DEMO_PROPOSALS.hotel;
  if (slug === 'demo-travel') return DEMO_PROPOSALS.travel;
  const workspace = loadWorkspace();
  return workspace.proposals.find((p) => p.slug === slug) || null;
}

export function recordCustomerSubmission({
  proposalSlug,
  proposalTitle,
  clientName,
  clientEmail,
  selectedUpgrades,
  totalValue,
  notes,
}) {
  const workspace = loadWorkspace();
  const entry = {
    id: `enq-${Date.now()}`,
    proposalSlug,
    proposalTitle,
    clientName,
    clientEmail,
    selectedUpgradeTitles: selectedUpgrades.map((u) => u.title),
    totalValue,
    notes,
    timestamp: new Date().toLocaleString(),
    isSample: false,
  };
  const updated = {
    ...workspace,
    customerEnquiries: [entry, ...workspace.customerEnquiries],
  };
  saveWorkspace(updated);
  return entry;
}

/**
 * Clearly labelled Demo / Mock AI Composition Workflow.
 * Never invents unlisted prices, availability, or catalogue items — strictly composes from selectedItemIds in the workspace catalogue.
 */
export function generateDemoProposalDraft({
  clientName,
  clientEmail,
  dates,
  guests,
  requirements,
  selectedItemIds,
  workspace,
}) {
  const selectedItems = workspace.catalogue.filter((item) => selectedItemIds.includes(item.id));
  const coreItems = selectedItems.filter((item) => !item.isUpgrade);
  const upgradeItems = selectedItems.filter((item) => item.isUpgrade);

  const brandName = workspace.businessProfile.businessName || 'Your Brand';
  const isTravel = workspace.businessProfile.type === 'travel';
  const safeClient = clientName?.trim() || 'Valued Guest';

  const sections = coreItems.map((item) => ({
    id: item.id,
    category: item.category,
    title: item.title,
    subtitle: item.subtitle || `${item.category} • From Your Catalogue`,
    description: item.description,
    image: item.image,
    highlights: [
      `Catalogue Category: ${item.category}`,
      `Unit Pricing: €${Number(item.price || 0).toLocaleString()} (${item.unit || 'per selection'})`,
    ],
    includedPrice: Number(item.price || 0),
    priceLabel: `€${Number(item.price || 0).toLocaleString()} (${item.unit || 'catalogue rate'})`,
  }));

  const upgrades = upgradeItems.map((item) => ({
    id: item.id,
    title: item.title,
    category: item.category,
    description: item.description,
    image: item.image,
    price: Number(item.price || 0),
  }));

  const slugBase = safeClient
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'custom';
  const slug = `${slugBase}-${Math.floor(100 + Math.random() * 900)}`;

  return {
    id: `prop-${Date.now()}`,
    slug,
    isSampleDemo: false,
    isDemoAiGenerated: true,
    status: 'Draft',
    createdAt: new Date().toLocaleDateString(),
    businessType: workspace.businessProfile.type,
    clientName: safeClient,
    clientEmail: clientEmail || '',
    dates: dates || 'Dates to be confirmed',
    guests: guests || '2 Guests',
    title: isTravel
      ? `${safeClient} — Bespoke Journey by ${brandName}`
      : `${safeClient} — Curated Stay at ${brandName}`,
    subtitle: requirements
      ? `Composed for your brief: "${requirements.slice(0, 120)}${requirements.length > 120 ? '...' : ''}"`
      : `Tailored visual proposal generated exclusively from ${brandName}'s live catalogue.`,
    welcomeTitle: `Prepared exclusively for ${safeClient}`,
    welcomeNote: requirements
      ? `Thank you for sharing your preferences (${requirements}). Below is your visual proposal composed strictly from ${brandName}'s selected offerings, allowing you to explore every detail and customise optional upgrades.`
      : `Welcome to your personalised visual proposal from ${brandName}. Explore each curated section and optional upgrade below.`,
    coverImage:
      sections[0]?.image || workspace.brandConfig.heroPhotography || luxuryImages.cliffsideVilla,
    brand: {
      name: brandName,
      tagline: workspace.businessProfile.tagline || workspace.businessProfile.location,
      primaryColor: workspace.brandConfig.primaryColor,
      accentColor: workspace.brandConfig.accentColor,
      backgroundColor: workspace.brandConfig.backgroundColor,
      darkColor: workspace.brandConfig.darkColor,
      displayFont: workspace.brandConfig.displayFont,
      logoUrl:
        workspace.brandConfig.logoMode === 'custom' && workspace.brandConfig.customLogoUrl
          ? workspace.brandConfig.customLogoUrl
          : '/assets/logo/salesmuse-logo.png',
    },
    sections,
    upgrades,
  };
}


const DEMO_REQUESTS_KEY = 'salesmuse_demo_requests_v1';
const CONTACT_ENQUIRIES_KEY = 'salesmuse_contact_enquiries_v1';

function saveFormRecord(key, record) {
  try {
    const existing = JSON.parse(localStorage.getItem(key) || '[]');
    const records = Array.isArray(existing) ? existing : [];

    const updated = [record, ...records];
    localStorage.setItem(key, JSON.stringify(updated));

    return record;
  } catch (error) {
    console.error('SalesMuse form storage failed:', error);
    return null;
  }
}

export function recordDemoRequest(formData) {
  return saveFormRecord(DEMO_REQUESTS_KEY, {
    id: `demo-${Date.now()}`,
    ...formData,
    submittedAt: new Date().toLocaleString(),
  });
}

export function recordContactEnquiry(formData) {
  return saveFormRecord(CONTACT_ENQUIRIES_KEY, {
    id: `contact-${Date.now()}`,
    ...formData,
    submittedAt: new Date().toLocaleString(),
  });
}

export function getDemoRequests() {
  try {
    const records = JSON.parse(localStorage.getItem(DEMO_REQUESTS_KEY) || '[]');
    return Array.isArray(records) ? records : [];
  } catch {
    return [];
  }
}

export function getContactEnquiries() {
  try {
    const records = JSON.parse(localStorage.getItem(CONTACT_ENQUIRIES_KEY) || '[]');
    return Array.isArray(records) ? records : [];
  } catch {
    return [];
  }
}
