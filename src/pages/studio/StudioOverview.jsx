import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Layers, Palette, Compass, ArrowUpRight, Inbox, Building2 } from 'lucide-react';

export default function StudioOverview({ workspace, onNavigate, onStartOnboarding }) {
  const { businessProfile, proposals, catalogue, customerEnquiries } = workspace;

  return (
    <div className="space-y-8">
      {/* Onboarding / Workspace Status Banner */}
      <div className="rounded-3xl bg-brand-forest text-brand-cream p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-brand-travertine/30 shadow-luxury">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-brand-pink font-semibold">
            <Building2 className="w-3.5 h-3.5" />
            <span>
              {businessProfile.type === 'travel' ? 'Luxury Travel Brand' : 'Hotels & Resorts'} Workspace
              {!businessProfile.onboarded && ' • Demo Mode'}
            </span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-white">
            {businessProfile.businessName}
          </h2>
          <p className="text-xs sm:text-sm text-brand-cream/75 max-w-2xl">
            {businessProfile.onboarded
              ? `${businessProfile.location} — ${businessProfile.tagline}`
              : 'Currently loaded with sample Mediterranean catalogue items. Run Business Onboarding to configure your property or travel brand.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            onClick={onStartOnboarding}
            className="px-5 py-2.5 rounded-full bg-brand-cream text-brand-forest text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
          >
            {businessProfile.onboarded ? 'Reconfigure Onboarding' : 'Start Business Onboarding'}
          </button>
          <button
            onClick={() => onNavigate('composer')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-pink text-white text-xs font-bold uppercase tracking-wider shadow-glow-pink"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>New AI Proposal</span>
          </button>
        </div>
      </div>

      {/* Summary Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <button
          onClick={() => onNavigate('proposals')}
          className="text-left bg-white rounded-2xl p-6 border border-brand-travertine/50 shadow-sm hover:border-brand-emerald transition-all"
        >
          <div className="flex items-center justify-between text-brand-emerald mb-3">
            <Layers className="w-5 h-5" />
            <ArrowUpRight className="w-4 h-4 opacity-50" />
          </div>
          <p className="font-editorial text-4xl font-bold text-brand-forest">{proposals.length}</p>
          <p className="text-xs text-brand-forest/65 font-medium mt-1">
            Proposals in Workspace
          </p>
        </button>

        <button
          onClick={() => onNavigate('catalogue')}
          className="text-left bg-white rounded-2xl p-6 border border-brand-travertine/50 shadow-sm hover:border-brand-emerald transition-all"
        >
          <div className="flex items-center justify-between text-brand-emerald mb-3">
            <Compass className="w-5 h-5" />
            <ArrowUpRight className="w-4 h-4 opacity-50" />
          </div>
          <p className="font-editorial text-4xl font-bold text-brand-forest">{catalogue.length}</p>
          <p className="text-xs text-brand-forest/65 font-medium mt-1">
            Live Catalogue Offerings
          </p>
        </button>

        <button
          onClick={() => onNavigate('brand')}
          className="text-left bg-white rounded-2xl p-6 border border-brand-travertine/50 shadow-sm hover:border-brand-emerald transition-all"
        >
          <div className="flex items-center justify-between text-brand-pink mb-3">
            <Palette className="w-5 h-5" />
            <ArrowUpRight className="w-4 h-4 opacity-50" />
          </div>
          <p className="font-editorial text-2xl font-bold text-brand-forest truncate">
            {workspace.brandConfig.displayFont}
          </p>
          <p className="text-xs text-brand-forest/65 font-medium mt-1">
            Active Brand Typography
          </p>
        </button>

        <button
          onClick={() => onNavigate('analytics')}
          className="text-left bg-white rounded-2xl p-6 border border-brand-travertine/50 shadow-sm hover:border-brand-emerald transition-all"
        >
          <div className="flex items-center justify-between text-brand-pink mb-3">
            <Inbox className="w-5 h-5" />
            <ArrowUpRight className="w-4 h-4 opacity-50" />
          </div>
          <p className="font-editorial text-4xl font-bold text-brand-forest">
            {customerEnquiries.length}
          </p>
          <p className="text-xs text-brand-forest/65 font-medium mt-1">
            Customer Selections Logged
          </p>
        </button>
      </div>

      {/* Two-Column Recent Proposals & Customer Selections */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-brand-travertine/50 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-editorial text-2xl font-bold text-brand-forest">
              Published & Draft Proposals
            </h3>
            <button
              onClick={() => onNavigate('proposals')}
              className="text-xs font-bold text-brand-emerald hover:text-brand-pink"
            >
              Manage All
            </button>
          </div>
          <div className="space-y-3">
            {proposals.slice(0, 4).map((p) => (
              <div
                key={p.id}
                className="p-4 rounded-2xl bg-brand-cream/35 border border-brand-travertine/40 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-brand-emerald/15 text-brand-emerald font-bold">
                      {p.status}
                    </span>
                    <span className="text-[11px] text-brand-forest/60">{p.clientName}</span>
                  </div>
                  <p className="font-editorial text-lg font-bold text-brand-forest truncate mt-0.5">
                    {p.title}
                  </p>
                </div>
                <Link
                  to={`/p/${p.slug}`}
                  className="shrink-0 px-3.5 py-1.5 rounded-full bg-brand-emerald text-white text-[11px] font-bold uppercase tracking-wider hover:bg-opacity-90"
                >
                  Open /p/{p.slug}
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-brand-travertine/50 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-editorial text-2xl font-bold text-brand-forest">
              Recent Customer Selections
            </h3>
            <span className="text-[10px] font-mono uppercase tracking-wider text-brand-forest/55">
              Local Prototype Log
            </span>
          </div>
          <div className="space-y-3">
            {customerEnquiries.slice(0, 4).map((enq) => (
              <div
                key={enq.id}
                className="p-4 rounded-2xl bg-brand-cream/35 border border-brand-travertine/40 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-brand-forest">{enq.clientName}</span>
                  <span className="font-editorial text-xl font-bold text-brand-emerald">
                    €{Number(enq.totalValue || 0).toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-brand-forest/70">{enq.proposalTitle}</p>
                {enq.selectedUpgradeTitles?.length > 0 && (
                  <p className="text-[11px] text-brand-pink font-medium">
                    Upgrades: {enq.selectedUpgradeTitles.join(', ')}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
