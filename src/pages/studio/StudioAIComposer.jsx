
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Check,
  ArrowRight,
  Eye,
  Send,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';
import { generateDemoProposalDraft } from '../../services/storageService';

export default function StudioAIComposer({
  workspace,
  onUpdateWorkspace,
  onNavigate,
}) {
  // Restore the latest unfinished draft when Composer opens.
  const savedDraft = workspace.draftProposals?.[0] || null;

  const [step, setStep] = useState(savedDraft ? 2 : 1);
  const [clientName, setClientName] = useState(savedDraft?.clientName || '');
  const [clientEmail, setClientEmail] = useState(savedDraft?.clientEmail || '');
  const [dates, setDates] = useState(savedDraft?.dates || 'August 14 – August 19');
  const [guests, setGuests] = useState(savedDraft?.guests || '2 Guests');
  const [requirements, setRequirements] = useState(
    'Anniversary getaway overlooking the open sea with private terrace dining and a sunset coastal boat experience.'
  );

  const [selectedIds, setSelectedIds] = useState(
    workspace.catalogue.slice(0, 3).map((item) => item.id)
  );

  const [draft, setDraft] = useState(savedDraft);
  const [publishedProposal, setPublishedProposal] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Save the current draft into the shared workspace.
  const persistDraft = (updatedDraft) => {
    setDraft(updatedDraft);

    onUpdateWorkspace({
      ...workspace,
      draftProposals: [
        updatedDraft,
        ...(workspace.draftProposals || []).filter(
          (item) => item.id !== updatedDraft.id
        ),
      ],
    });
  };

  const toggleCatalogueItem = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // STEP 1: Generate a proposal draft.
  const handleGenerateDraft = (e) => {
    e.preventDefault();

    if (!clientName.trim()) {
      setErrorMsg('Please enter a customer or family name.');
      return;
    }

    if (selectedIds.length === 0) {
      setErrorMsg(
        'Select at least one offering from your Experience Catalogue.'
      );
      return;
    }

    setErrorMsg('');

    const generated = generateDemoProposalDraft({
      clientName,
      clientEmail,
      dates,
      guests,
      requirements,
      selectedItemIds: selectedIds,
      workspace,
    });

    persistDraft(generated);
    setStep(2);
  };

  // STEP 2 / 3: Publish the saved draft.
  const handlePublish = () => {
    if (!draft) return;

    const finalProposal = {
      ...draft,
      status: 'Published',
    };

    onUpdateWorkspace({
      ...workspace,

      // Remove the draft from unfinished drafts.
      draftProposals: (workspace.draftProposals || []).filter(
        (item) => item.id !== draft.id
      ),

      // Add or update the published proposal without duplicates.
      proposals: [
        finalProposal,
        ...(workspace.proposals || []).filter(
          (item) =>
            item.id !== draft.id &&
            item.slug !== finalProposal.slug
        ),
      ],
    });

    setPublishedProposal(finalProposal);
    setDraft(finalProposal);
    setStep(4);
  };

  // Start a completely new proposal.
  const handleComposeAnother = () => {
    setStep(1);
    setClientName('');
    setClientEmail('');
    setDates('August 14 – August 19');
    setGuests('2 Guests');
    setRequirements(
      'Anniversary getaway overlooking the open sea with private terrace dining and a sunset coastal boat experience.'
    );
    setSelectedIds(workspace.catalogue.slice(0, 3).map((item) => item.id));
    setDraft(null);
    setPublishedProposal(null);
    setErrorMsg('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-brand-pink font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            Demo / Mock AI Composition Workflow
          </span>

          <h2 className="font-editorial text-3xl font-bold text-brand-forest">
            AI Proposal Composer
          </h2>

          <p className="text-xs text-brand-forest/70">
            Strictly composes drafts from your real Experience Catalogue items
            — never inventing unlisted prices or availability.
          </p>
        </div>

        <div className="flex items-center gap-2 text-[11px] font-semibold">
          {[
            '1. Enquiry & Catalogue',
            '2. Edit Draft',
            '3. Preview',
            '4. Published',
          ].map((label, idx) => (
            <span
              key={label}
              className={`px-3 py-1 rounded-full border ${
                step === idx + 1
                  ? 'bg-brand-emerald text-white border-brand-emerald'
                  : 'bg-white text-brand-forest/60 border-brand-travertine/50'
              }`}
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* STEP 1: Enquiry + Requirements + Catalogue Items */}
      {step === 1 && (
        <form
          onSubmit={handleGenerateDraft}
          className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-travertine/50 shadow-sm space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div>
              <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">
                Customer / Party Name *
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g. Mr. & Mrs. Sterling"
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-travertine focus:outline-none focus:border-brand-emerald"
              />
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">
                Client Email
              </label>
              <input
                type="email"
                value={clientEmail}
                onChange={(e) => setClientEmail(e.target.value)}
                placeholder="client@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-travertine focus:outline-none focus:border-brand-emerald"
              />
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">
                Requested Dates
              </label>
              <input
                type="text"
                value={dates}
                onChange={(e) => setDates(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-travertine focus:outline-none focus:border-brand-emerald"
              />
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">
                Party Size
              </label>
              <input
                type="text"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-travertine focus:outline-none focus:border-brand-emerald"
              />
            </div>
          </div>

          <div className="text-xs">
            <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">
              Customer Requirements & Enquiry Notes
            </label>
            <textarea
              rows={3}
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-brand-travertine focus:outline-none focus:border-brand-emerald"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-bold uppercase tracking-wider text-brand-forest">
                Select Verified Catalogue Offerings ({selectedIds.length} selected)
              </label>

              <button
                type="button"
                onClick={() => onNavigate('catalogue')}
                className="text-xs font-semibold text-brand-emerald hover:text-brand-pink"
              >
                + Edit Catalogue Items
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {workspace.catalogue.map((item) => {
                const isSelected = selectedIds.includes(item.id);

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleCatalogueItem(item.id)}
                    className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                      isSelected
                        ? 'border-brand-pink bg-brand-cream/40 shadow-sm'
                        : 'border-brand-travertine/50 hover:border-brand-emerald'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-12 h-12 rounded-xl object-cover shrink-0"
                    />

                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] font-mono uppercase text-brand-emerald font-bold">
                        {item.category} {item.isUpgrade ? '• Upgrade' : ''}
                      </span>

                      <p className="font-semibold text-xs text-brand-forest truncate">
                        {item.title}
                      </p>

                      <p className="text-[11px] text-brand-forest/65">
                        €{Number(item.price || 0).toLocaleString()}
                      </p>
                    </div>

                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-brand-pink text-white'
                          : 'border border-brand-travertine'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-brand-pink/10 border border-brand-pink/30 text-xs text-brand-pink flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-pink text-white text-xs font-bold uppercase tracking-wider shadow-glow-pink"
            >
              <Sparkles className="w-4 h-4" />
              <span>Generate Structured Draft (Demo AI)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}

      {/* STEP 2: Edit Generated Proposal Draft */}
      {step === 2 && draft && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-travertine/50 shadow-sm space-y-6">
          <div className="p-3.5 rounded-2xl bg-brand-emerald/10 border border-brand-emerald/20 text-xs text-brand-emerald">
            <strong>Demo AI Draft Generated:</strong> Composed from{' '}
            {draft.sections.length} core catalogue section(s) and{' '}
            {draft.upgrades.length} optional upgrade(s). Edit copy below before
            previewing.
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">
                Proposal Title
              </label>
              <input
                type="text"
                value={draft.title}
                onChange={(e) =>
                  persistDraft({ ...draft, title: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-travertine"
              />
            </div>

            <div>
              <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">
                Shareable Route Slug
              </label>

              <div className="flex items-center rounded-xl border border-brand-travertine overflow-hidden">
                <span className="px-3 py-2.5 bg-brand-cream/60 text-brand-forest/65 font-mono">
                  /p/
                </span>

                <input
                  type="text"
                  value={draft.slug}
                  onChange={(e) =>
                    persistDraft({
                      ...draft,
                      slug: e.target.value
                        .replace(/[^a-z0-9-]/gi, '-')
                        .toLowerCase(),
                    })
                  }
                  className="w-full px-3 py-2.5 focus:outline-none font-mono"
                />
              </div>
            </div>
          </div>

          <div className="text-xs">
            <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">
              Cover Subtitle
            </label>
            <input
              type="text"
              value={draft.subtitle}
              onChange={(e) =>
                persistDraft({ ...draft, subtitle: e.target.value })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-brand-travertine"
            />
          </div>

          <div className="text-xs">
            <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">
              Personalised Welcome Letter
            </label>
            <textarea
              rows={3}
              value={draft.welcomeNote}
              onChange={(e) =>
                persistDraft({ ...draft, welcomeNote: e.target.value })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-brand-travertine"
            />
          </div>

          <div className="flex flex-wrap justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-5 py-2.5 rounded-full border border-brand-travertine text-xs font-bold uppercase tracking-wider"
            >
              Back to Enquiry
            </button>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-emerald text-white text-xs font-bold uppercase tracking-wider"
              >
                <Eye className="w-4 h-4" />
                <span>Preview Customer View</span>
              </button>

              <button
                type="button"
                onClick={handlePublish}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-pink text-white text-xs font-bold uppercase tracking-wider shadow-glow-pink"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Publish Proposal</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: In-Studio Customer Preview */}
      {step === 3 && draft && (
        <div className="space-y-4">
          <div className="bg-white rounded-3xl overflow-hidden border border-brand-travertine shadow-luxury">
            <div className="bg-brand-forest text-white p-8 sm:p-10 relative">
              <img
                src={draft.coverImage}
                alt={draft.title}
                className="absolute inset-0 w-full h-full object-cover opacity-35"
              />

              <div className="relative z-10 space-y-2 max-w-2xl">
                <span className="text-[11px] font-mono uppercase tracking-widest text-brand-pink font-bold">
                  Customer View Preview • {draft.brand.name}
                </span>

                <h3 className="font-editorial text-4xl font-medium">
                  {draft.title}
                </h3>

                <p className="text-sm text-brand-cream/85">
                  {draft.subtitle}
                </p>
              </div>
            </div>

            <div className="p-8 space-y-6">
              <div className="space-y-1">
                <h4 className="font-editorial text-2xl font-bold text-brand-forest">
                  {draft.welcomeTitle}
                </h4>

                <p className="text-sm text-brand-forest/75">
                  {draft.welcomeNote}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {draft.sections.map((sec) => (
                  <div
                    key={sec.id}
                    className="p-4 rounded-2xl border border-brand-travertine/50 flex gap-4 items-center"
                  >
                    <img
                      src={sec.image}
                      alt={sec.title}
                      className="w-20 h-20 rounded-xl object-cover shrink-0"
                    />

                    <div>
                      <span className="text-[10px] font-mono uppercase text-brand-emerald font-bold">
                        {sec.category}
                      </span>

                      <p className="font-editorial text-xl font-bold text-brand-forest">
                        {sec.title}
                      </p>

                      <p className="text-xs font-semibold text-brand-pink">
                        {sec.priceLabel}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="px-5 py-2.5 rounded-full border border-brand-travertine text-xs font-bold uppercase tracking-wider bg-white"
            >
              Back to Edit
            </button>

            <button
              type="button"
              onClick={handlePublish}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-brand-pink text-white text-xs font-bold uppercase tracking-wider shadow-glow-pink"
            >
              <Send className="w-4 h-4" />
              <span>Publish & Generate Shareable Link</span>
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Published Confirmation */}
      {step === 4 && publishedProposal && (
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-brand-emerald/40 shadow-luxury text-center space-y-5 max-w-2xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-brand-emerald text-white mx-auto flex items-center justify-center">
            <Check className="w-8 h-8 text-brand-pink" />
          </div>

          <h3 className="font-editorial text-4xl font-bold text-brand-forest">
            Proposal Published!
          </h3>

          <p className="text-sm text-brand-forest/75">
            Your bespoke monograph for{' '}
            <strong>{publishedProposal.clientName}</strong> is now active in
            this prototype at:
          </p>

          <div className="p-3 rounded-xl bg-brand-cream/60 border border-brand-travertine font-mono text-xs text-brand-emerald font-bold">
            /p/{publishedProposal.slug}
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to={`/p/${publishedProposal.slug}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-pink text-white text-xs font-bold uppercase tracking-wider shadow-glow-pink"
            >
              <span>Open Customer Proposal</span>
              <ExternalLink className="w-4 h-4" />
            </Link>

            <button
              onClick={handleComposeAnother}
              className="px-6 py-3 rounded-full border border-brand-emerald text-brand-emerald text-xs font-bold uppercase tracking-wider"
            >
              Compose Another
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
