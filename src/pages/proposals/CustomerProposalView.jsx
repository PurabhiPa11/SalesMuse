import React, { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Sparkles,
  Check,
  Plus,
  Minus,
  ArrowLeft,
  Calendar,
  Users,
  CheckCircle2,
  Send,
  Layers,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { findProposalBySlug, recordCustomerSubmission } from '../../services/storageService';

export default function CustomerProposalView({ forcedSlug }) {
  const params = useParams();
  const slug = forcedSlug || params.slug || 'sample-proposal';
  return <CustomerProposalContent key={slug} slug={slug} />;
}

function CustomerProposalContent({ slug }) {
  const proposal = useMemo(() => findProposalBySlug(slug), [slug]);
  const [selectedUpgradeIds, setSelectedUpgradeIds] = useState([]);
  const [guestName, setGuestName] = useState(proposal?.clientName || '');
  const [guestEmail, setGuestEmail] = useState(proposal?.clientEmail || '');
  const [guestNotes, setGuestNotes] = useState('');
  const [submittedConfirmation, setSubmittedConfirmation] = useState(null);

  if (!proposal) {
    return (
      <div className="min-h-screen bg-brand-cream text-brand-forest flex items-center justify-center px-6">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-brand-travertine text-center space-y-4 shadow-luxury">
          <h1 className="font-editorial text-3xl font-bold">Proposal Not Found</h1>
          <p className="text-sm text-brand-forest/75">
            No published proposal matches route <code>/p/{slug}</code> in local browser storage. Publish one from SalesMuse Studio or explore a sample demo.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/demos/hotel"
              className="px-5 py-2.5 rounded-full bg-brand-emerald text-white text-xs font-bold uppercase tracking-wider"
            >
              Demo A: Hotel
            </Link>
            <Link
              to="/studio"
              className="px-5 py-2.5 rounded-full bg-brand-pink text-white text-xs font-bold uppercase tracking-wider"
            >
              Open Studio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const brandPrimary = proposal.brand?.primaryColor || '#075B42';
  const brandAccent = proposal.brand?.accentColor || '#F32683';
  const brandBg = proposal.brand?.backgroundColor || '#FFF1E3';
  const brandDark = proposal.brand?.darkColor || '#17251F';
  const fontClass = proposal.brand?.displayFont === 'Manrope' ? 'font-sans' : 'font-editorial';

  const coreTotal = proposal.sections.reduce(
    (sum, sec) => sum + Number(sec.includedPrice || 0),
    0
  );
  const selectedUpgrades = proposal.upgrades.filter((u) => selectedUpgradeIds.includes(u.id));
  const upgradesTotal = selectedUpgrades.reduce((sum, u) => sum + Number(u.price || 0), 0);
  const grandTotal = coreTotal + upgradesTotal;

  const toggleUpgrade = (id) => {
    setSelectedUpgradeIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConfirmSelection = (e) => {
    e.preventDefault();
    const record = recordCustomerSubmission({
      proposalSlug: proposal.slug,
      proposalTitle: proposal.title,
      clientName: guestName || proposal.clientName,
      clientEmail: guestEmail || 'guest@example.com',
      selectedUpgrades,
      totalValue: grandTotal,
      notes: guestNotes,
    });
    setSubmittedConfirmation(record);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 },
      colors: [brandPrimary, brandBg, brandAccent, '#DCC8AD'],
    });
  };

  return (
    <div style={{ backgroundColor: brandBg, color: brandDark }} className="min-h-screen font-sans">
      {/* Top Prototype / Demo Context Bar */}
      <div className="sticky top-0 z-40 bg-brand-forest/95 backdrop-blur-md text-brand-cream border-b border-brand-travertine/25 px-4 sm:px-8 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs text-brand-travertine hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>SalesMuse</span>
            </Link>
            <span className="text-brand-travertine/40">|</span>
            <span className="text-[11px] font-mono uppercase tracking-wider text-brand-pink font-semibold">
              {proposal.isSampleDemo
                ? proposal.demoLabel || 'Fictional Sample Proposal'
                : 'Published Customer Proposal Prototype'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Link
              to="/demos/hotel"
              className={`px-3 py-1 rounded-full border transition-colors ${
                slug === 'demo-hotel'
                  ? 'bg-brand-pink text-white border-brand-pink'
                  : 'border-brand-travertine/30 text-brand-cream/80 hover:text-white'
              }`}
            >
              Demo A: Hotel
            </Link>
            <Link
              to="/demos/travel"
              className={`px-3 py-1 rounded-full border transition-colors ${
                slug === 'demo-travel'
                  ? 'bg-brand-pink text-white border-brand-pink'
                  : 'border-brand-travertine/30 text-brand-cream/80 hover:text-white'
              }`}
            >
              Demo B: Travel
            </Link>
            <Link
              to="/studio"
              className="px-3.5 py-1 rounded-full bg-brand-emerald text-white font-semibold hover:bg-opacity-90 transition-colors"
            >
              Open Studio
            </Link>
          </div>
        </div>
      </div>

      {/* 1. Full-Bleed Editorial Proposal Cover */}
      <section className="relative min-h-[82vh] flex items-end overflow-hidden bg-brand-forest text-white">
        <img
          src={proposal.coverImage}
          alt={proposal.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, ${brandDark} 8%, rgba(23,37,31,0.55) 55%, rgba(23,37,31,0.45) 100%)`,
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-5">
            {/* Brand Identity Header */}
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-full overflow-hidden flex items-center justify-center bg-transparent shrink-0">
                <img
                  src={proposal.brand?.logoUrl || '/assets/logo/salesmuse-logo.png'}
                  alt={proposal.brand?.name || 'Brand Logo'}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-editorial text-xl font-bold text-white leading-tight">
                  {proposal.brand?.name}
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-brand-travertine">
                  {proposal.brand?.tagline}
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wider uppercase text-brand-travertine">
              <Sparkles className="w-3.5 h-3.5" style={{ color: brandAccent }} />
              <span>Prepared for {proposal.clientName}</span>
            </div>

            <h1 className={`${fontClass} text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.04] text-white`}>
              {proposal.title}
            </h1>

            <p className="text-base sm:text-lg text-white/85 font-light max-w-2xl leading-relaxed">
              {proposal.subtitle}
            </p>

            <div className="flex flex-wrap gap-5 pt-2 text-xs text-brand-travertine font-medium">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" style={{ color: brandAccent }} />
                {proposal.dates}
              </span>
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4" style={{ color: brandAccent }} />
                {proposal.guests}
              </span>
            </div>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="bg-white/10 backdrop-blur-md border border-white/25 rounded-2xl p-5 w-full max-w-xs space-y-2">
              <p className="text-[10px] font-mono uppercase tracking-widest text-brand-travertine">
                Current Curated Valuation
              </p>
              <p className={`${fontClass} text-4xl font-bold text-white`}>
                €{grandTotal.toLocaleString()}
              </p>
              <p className="text-[11px] text-white/75">
                {selectedUpgrades.length > 0
                  ? `Includes ${selectedUpgrades.length} selected upgrade(s)`
                  : 'Core stay & curated experiences included'}
              </p>
              <a
                href="#proposal-customise"
                className="mt-2 w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full text-white text-xs font-bold uppercase tracking-wider transition-transform hover:scale-[1.02]"
                style={{ backgroundColor: brandAccent }}
              >
                <span>Customise & Confirm</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Personalised Welcome Letter */}
      <section className="py-16 md:py-24 max-w-4xl mx-auto px-6 md:px-12 text-center space-y-5">
        <span
          className="text-xs font-mono uppercase tracking-widest font-bold"
          style={{ color: brandPrimary }}
        >
          Personal Invitation
        </span>
        <h2 className={`${fontClass} text-3xl sm:text-4xl md:text-5xl font-medium`}>
          {proposal.welcomeTitle}
        </h2>
        <p className="text-base sm:text-lg opacity-80 font-light leading-relaxed">
          {proposal.welcomeNote}
        </p>
        {proposal.isSampleDemo && (
          <p className="inline-block text-[11px] px-4 py-1.5 rounded-full bg-brand-travertine/30 border border-brand-travertine text-brand-forest/75">
            Note: Fictional sample hotel/travel itinerary & illustrative pricing for interactive demonstration.
          </p>
        )}
      </section>

      {/* 3. Visual Experience / Accommodation / Destination Chapters */}
      <section className="pb-20 max-w-7xl mx-auto px-6 md:px-12 space-y-20">
        {proposal.sections.map((section, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <div
              key={section.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-luxury border border-brand-travertine/40"
            >
              <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                <div className="rounded-2xl overflow-hidden aspect-[16/11] relative group">
                  <img
                    src={section.image}
                    alt={section.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 px-3.5 py-1 rounded-full text-white text-[11px] font-semibold uppercase tracking-wider" style={{ backgroundColor: brandPrimary }}>
                    {section.category}
                  </div>
                </div>
              </div>

              <div className={`lg:col-span-6 space-y-5 ${reversed ? 'lg:order-1' : ''}`}>
                <div className="space-y-1">
                  <p className="text-xs font-mono uppercase tracking-widest opacity-65">
                    Chapter 0{idx + 1}
                  </p>
                  <h3 className={`${fontClass} text-3xl sm:text-4xl font-medium`}>
                    {section.title}
                  </h3>
                  <p className="text-sm font-medium" style={{ color: brandPrimary }}>
                    {section.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-base opacity-80 font-light leading-relaxed">
                  {section.description}
                </p>

                {section.highlights?.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {section.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-2 text-xs font-medium opacity-85">
                        <Check className="w-4 h-4 shrink-0" style={{ color: brandAccent }} />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="pt-4 border-t border-brand-travertine/40 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wider opacity-60 font-semibold">
                    {section.priceLabel}
                  </span>
                  <span className={`${fontClass} text-2xl font-bold`} style={{ color: brandPrimary }}>
                    €{Number(section.includedPrice || 0).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* 4. Interactive Optional Upgrades & Live Pricing Breakdown */}
      <section
        id="proposal-customise"
        className="py-20 bg-brand-forest text-brand-cream"
        style={{ backgroundColor: brandDark }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Upgrade Cards */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-brand-pink font-semibold">
                <Layers className="w-4 h-4" />
                <span>Tailor Your Experience</span>
              </div>
              <h2 className={`${fontClass} text-3xl sm:text-4xl md:text-5xl font-medium text-white`}>
                Optional Upgrades & Private Enhancements
              </h2>
              <p className="text-sm text-brand-cream/75 font-light">
                Select any optional experiences below to preview your personalised total in real time.
              </p>
            </div>

            {proposal.upgrades.length === 0 ? (
              <div className="p-6 rounded-2xl bg-white/5 border border-brand-travertine/20 text-sm text-brand-cream/75">
                No optional upgrades were attached to this proposal draft.
              </div>
            ) : (
              <div className="space-y-4">
                {proposal.upgrades.map((upg) => {
                  const selected = selectedUpgradeIds.includes(upg.id);
                  return (
                    <div
                      key={upg.id}
                      onClick={() => toggleUpgrade(upg.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') toggleUpgrade(upg.id); }}
                      className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row gap-4 items-start sm:items-center ${
                        selected
                          ? 'bg-white/15 border-brand-pink shadow-glow-pink'
                          : 'bg-white/5 border-brand-travertine/25 hover:border-brand-travertine/60'
                      }`}
                    >
                      <img
                        src={upg.image}
                        alt={upg.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full sm:w-24 h-36 sm:h-24 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-brand-travertine">
                          {upg.category}
                        </span>
                        <h4 className={`${fontClass} text-2xl font-medium text-white`}>
                          {upg.title}
                        </h4>
                        <p className="text-xs text-brand-cream/75 font-light leading-relaxed">
                          {upg.description}
                        </p>
                      </div>
                      <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2 shrink-0">
                        <span className={`${fontClass} text-2xl font-bold text-brand-travertine`}>
                          +€{Number(upg.price || 0).toLocaleString()}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider ${
                            selected ? 'bg-brand-pink text-white' : 'bg-white/15 text-white'
                          }`}
                        >
                          {selected ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                          <span>{selected ? 'Selected' : 'Add'}</span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Live Pricing Summary & Enquiry Confirmation */}
          <div className="lg:col-span-5 bg-brand-cream text-brand-forest rounded-3xl p-7 sm:p-9 shadow-2xl border border-brand-travertine space-y-6 lg:sticky lg:top-20">
            <div className="space-y-1 pb-4 border-b border-brand-travertine/60">
              <p className="text-[11px] font-mono uppercase tracking-widest font-bold" style={{ color: brandPrimary }}>
                Proposal Investment Summary
              </p>
              <h3 className={`${fontClass} text-3xl font-bold`}>Your Bespoke Total</h3>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-brand-forest/75">Core Stay & Experiences</span>
                <span className="font-semibold">€{coreTotal.toLocaleString()}</span>
              </div>

              {selectedUpgrades.map((u) => (
                <div key={u.id} className="flex justify-between text-xs text-brand-emerald font-medium">
                  <span>+ {u.title}</span>
                  <span>€{Number(u.price || 0).toLocaleString()}</span>
                </div>
              ))}

              <div className="pt-4 border-t border-brand-travertine/60 flex items-baseline justify-between">
                <span className="text-xs font-bold uppercase tracking-wider">Estimated Total</span>
                <span className={`${fontClass} text-4xl font-bold`} style={{ color: brandPrimary }}>
                  €{grandTotal.toLocaleString()}
                </span>
              </div>
            </div>

            {!submittedConfirmation ? (
              <form onSubmit={handleConfirmSelection} className="space-y-4 pt-2 border-t border-brand-travertine/40">
                <p className="text-xs text-brand-forest/75 leading-relaxed">
                  Confirm your preferred configuration below. Your selection is saved to SalesMuse Studio’s enquiry log in this prototype.
                </p>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Guest Full Name"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-brand-travertine text-sm focus:outline-none focus:border-brand-emerald"
                />
                <input
                  type="email"
                  required
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-brand-travertine text-sm focus:outline-none focus:border-brand-emerald"
                />
                <textarea
                  rows={2}
                  value={guestNotes}
                  onChange={(e) => setGuestNotes(e.target.value)}
                  placeholder="Optional dietary, arrival, or celebration notes..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-brand-travertine text-sm focus:outline-none focus:border-brand-emerald"
                />
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full text-white text-xs font-bold uppercase tracking-widest shadow-glow-pink transition-transform hover:scale-[1.01]"
                  style={{ backgroundColor: brandAccent }}
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Confirm Selection & Send Enquiry</span>
                </button>
              </form>
            ) : (
              <div className="p-5 rounded-2xl bg-brand-emerald/10 border border-brand-emerald/30 space-y-3 text-center">
                <CheckCircle2 className="w-10 h-10 text-brand-emerald mx-auto" />
                <h4 className={`${fontClass} text-2xl font-bold text-brand-forest`}>
                  Selection Recorded
                </h4>
                <p className="text-xs text-brand-forest/80 leading-relaxed">
                  Thank you, <strong>{submittedConfirmation.clientName}</strong>. Your €{submittedConfirmation.totalValue.toLocaleString()} selection has been recorded in SalesMuse Studio.
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  <Link
                    to="/studio"
                    className="px-4 py-2 rounded-full bg-brand-emerald text-white text-[11px] font-bold uppercase tracking-wider"
                  >
                    View in Studio
                  </Link>
                  <button
                    onClick={() => setSubmittedConfirmation(null)}
                    className="px-4 py-2 rounded-full border border-brand-emerald text-brand-emerald text-[11px] font-bold uppercase tracking-wider"
                  >
                    Modify Selection
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
