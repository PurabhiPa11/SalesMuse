import React, { useState } from 'react';
import { Building2, Compass, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { getDefaultCatalogueForType } from '../../services/storageService';

export default function StudioOnboarding({ workspace, onComplete, onCancel }) {
  const [step, setStep] = useState(1);
  const [businessType, setBusinessType] = useState(workspace.businessProfile.type || 'hotel');
  const [businessName, setBusinessName] = useState(
    workspace.businessProfile.onboarded ? workspace.businessProfile.businessName : ''
  );
  const [location, setLocation] = useState(workspace.businessProfile.location || '');
  const [tagline, setTagline] = useState(workspace.businessProfile.tagline || '');
  const [primaryColor, setPrimaryColor] = useState(workspace.brandConfig.primaryColor || '#075B42');
  const [accentColor, setAccentColor] = useState(workspace.brandConfig.accentColor || '#F32683');
  const [displayFont, setDisplayFont] = useState(workspace.brandConfig.displayFont || 'Cormorant Garamond');
  const [selectedPillars, setSelectedPillars] = useState(
    businessType === 'hotel'
      ? ['Suites & Villas', 'Fine Dining', 'Thermal Spa & Wellness', 'Private Experiences']
      : ['Mediterranean Destinations', 'Boutique Accommodations', 'Private Yacht Activities', 'Tailored Packages']
  );

  const hotelOptions = [
    'Rooms & Deluxe Categories',
    'Suites & Villas',
    'Fine Dining',
    'Thermal Spa & Wellness',
    'Private Experiences',
    'Celebration Packages',
  ];

  const travelOptions = [
    'Mediterranean Destinations',
    'Boutique Accommodations',
    'Private Yacht Activities',
    'Bespoke Itineraries',
    'Tailored Packages',
    'Aviation & VIP Upgrades',
  ];

  const currentOptions = businessType === 'hotel' ? hotelOptions : travelOptions;

  const handleSelectType = (type) => {
    setBusinessType(type);
    setSelectedPillars(
      type === 'hotel'
        ? ['Suites & Villas', 'Fine Dining', 'Thermal Spa & Wellness', 'Private Experiences']
        : ['Mediterranean Destinations', 'Boutique Accommodations', 'Private Yacht Activities', 'Tailored Packages']
    );
  };

  const togglePillar = (item) => {
    setSelectedPillars((prev) =>
      prev.includes(item) ? prev.filter((p) => p !== item) : [...prev, item]
    );
  };

  const handleFinish = (e) => {
    e.preventDefault();
    const cleanName = businessName.trim() || (businessType === 'hotel' ? 'Palazzo Riviera Hotel' : 'Aurelia Bespoke Travel');
    const updated = {
      ...workspace,
      businessProfile: {
        ...workspace.businessProfile,
        onboarded: true,
        type: businessType,
        businessName: cleanName,
        location: location.trim() || 'Mediterranean Coast',
        tagline: tagline.trim() || (businessType === 'hotel' ? 'Luxury Coastal Hospitality' : 'Bespoke Travel Curation'),
        highlights: selectedPillars,
      },
      brandConfig: {
        ...workspace.brandConfig,
        primaryColor,
        accentColor,
        displayFont,
      },
      catalogue: getDefaultCatalogueForType(businessType),
    };
    onComplete(updated);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-brand-travertine/60 shadow-luxury p-6 sm:p-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-travertine/40 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-brand-pink font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            Business Onboarding • Step {step} of 3
          </span>
          <h2 className="font-editorial text-3xl font-bold text-brand-forest mt-1">
            Configure Your SalesMuse Workspace
          </h2>
        </div>
        {onCancel && (
          <button
            onClick={onCancel}
            className="text-xs font-semibold text-brand-forest/65 hover:text-brand-forest"
          >
            Cancel
          </button>
        )}
      </div>

      {/* Step Indicator */}
      <div className="grid grid-cols-3 gap-3">
        {['1. Business Type', '2. Brand Identity', '3. Offerings & Focus'].map((label, idx) => (
          <div
            key={label}
            className={`px-3 py-2 rounded-xl text-xs font-semibold text-center border ${
              step === idx + 1
                ? 'bg-brand-emerald text-white border-brand-emerald'
                : step > idx + 1
                ? 'bg-brand-emerald/10 text-brand-emerald border-brand-emerald/30'
                : 'bg-brand-cream/40 text-brand-forest/55 border-brand-travertine/40'
            }`}
          >
            {label}
          </div>
        ))}
      </div>

      <form onSubmit={handleFinish} className="space-y-6">
        {step === 1 && (
          <div className="space-y-6">
            <p className="text-sm text-brand-forest/75">
              Select your business model to tailor your Experience Catalogue categories and AI Proposal Composer structure:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <button
                type="button"
                onClick={() => handleSelectType('hotel')}
                className={`p-6 rounded-2xl border text-left space-y-3 transition-all ${
                  businessType === 'hotel'
                    ? 'border-brand-pink bg-brand-cream/40 shadow-glow-pink'
                    : 'border-brand-travertine/50 hover:border-brand-emerald'
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-brand-emerald text-white flex items-center justify-center">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="font-editorial text-2xl font-bold text-brand-forest">
                  Hotels & Resorts
                </h3>
                <p className="text-xs text-brand-forest/75 leading-relaxed">
                  Configure rooms, suites, cliffside dining, thermal spa rituals, private experiences, celebration packages, and room upgrades.
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleSelectType('travel')}
                className={`p-6 rounded-2xl border text-left space-y-3 transition-all ${
                  businessType === 'travel'
                    ? 'border-brand-pink bg-brand-cream/40 shadow-glow-pink'
                    : 'border-brand-travertine/50 hover:border-brand-emerald'
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-brand-emerald text-white flex items-center justify-center">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="font-editorial text-2xl font-bold text-brand-forest">
                  Luxury Travel Brands
                </h3>
                <p className="text-xs text-brand-forest/75 leading-relaxed">
                  Configure destinations, boutique accommodation, bespoke itineraries, curated activities, travel packages, and upgrades.
                </p>
              </button>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-emerald text-white text-xs font-bold uppercase tracking-wider"
              >
                <span>Continue to Brand Identity</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider mb-1.5">
                  Business Name *
                </label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder={businessType === 'hotel' ? 'e.g. Hotel Villa San Michele' : 'e.g. Aurelia Bespoke Travel'}
                  className="w-full px-4 py-2.5 rounded-xl border border-brand-travertine text-sm focus:outline-none focus:border-brand-emerald"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider mb-1.5">
                  {businessType === 'hotel' ? 'Property Location' : 'Primary Destinations'}
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder={businessType === 'hotel' ? 'e.g. Ravello, Amalfi Coast' : 'e.g. Italy, Greece & Côte d’Azur'}
                  className="w-full px-4 py-2.5 rounded-xl border border-brand-travertine text-sm focus:outline-none focus:border-brand-emerald"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider mb-1.5">
                  Primary Brand Colour
                </label>
                <div className="flex items-center gap-3 p-2 rounded-xl border border-brand-travertine">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer border-0"
                  />
                  <span className="text-xs font-mono">{primaryColor}</span>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider mb-1.5">
                  Interactive Accent Colour
                </label>
                <div className="flex items-center gap-3 p-2 rounded-xl border border-brand-travertine">
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer border-0"
                  />
                  <span className="text-xs font-mono">{accentColor}</span>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider mb-1.5">
                  Editorial Display Font
                </label>
                <select
                  value={displayFont}
                  onChange={(e) => setDisplayFont(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-brand-travertine text-sm"
                >
                  <option value="Cormorant Garamond">Cormorant Garamond (Editorial Serif)</option>
                  <option value="Manrope">Manrope (Architectural Sans)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider mb-1.5">
                Editorial Tagline
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="e.g. Sunlit Cliffside Sanctuary overlooking the Tyrrhenian Sea"
                className="w-full px-4 py-2.5 rounded-xl border border-brand-travertine text-sm"
              />
            </div>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-5 py-2.5 rounded-full border border-brand-travertine text-xs font-bold uppercase tracking-wider"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-emerald text-white text-xs font-bold uppercase tracking-wider"
              >
                <span>Continue to Catalogue Focus</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <p className="text-sm text-brand-forest/75">
              Select the offering categories you showcase in client proposals. Completing onboarding pre-loads structured {businessType === 'hotel' ? 'Hotel & Resort' : 'Luxury Travel Brand'} sample items you can edit anytime.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentOptions.map((opt) => {
                const active = selectedPillars.includes(opt);
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => togglePillar(opt)}
                    className={`p-3.5 rounded-xl border text-left flex items-center justify-between text-xs font-semibold transition-all ${
                      active
                        ? 'bg-brand-emerald/10 border-brand-emerald text-brand-emerald'
                        : 'bg-white border-brand-travertine/60 text-brand-forest/70'
                    }`}
                  >
                    <span>{opt}</span>
                    {active && <CheckCircle2 className="w-4 h-4 text-brand-pink" />}
                  </button>
                );
              })}
            </div>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-5 py-2.5 rounded-full border border-brand-travertine text-xs font-bold uppercase tracking-wider"
              >
                Back
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-brand-pink text-white text-xs font-bold uppercase tracking-wider shadow-glow-pink"
              >
                <span>Save & Launch Workspace</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
