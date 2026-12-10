import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Check, ExternalLink, Trash2, Plus, Globe } from 'lucide-react';

export default function StudioProposals({ workspace, onUpdateWorkspace, onNavigate }) {
  const [copiedSlug, setCopiedSlug] = useState(null);

  const handleCopyLink = (slug) => {
    const url = `${window.location.origin}/p/${slug}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  const handleToggleStatus = (id) => {
    const updated = {
      ...workspace,
      proposals: workspace.proposals.map((p) =>
        p.id === id ? { ...p, status: p.status === 'Published' ? 'Draft' : 'Published' } : p
      ),
    };
    onUpdateWorkspace(updated);
  };

  const handleDelete = (id) => {
    const updated = {
      ...workspace,
      proposals: workspace.proposals.filter((p) => p.id !== id),
    };
    onUpdateWorkspace(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-3xl font-bold text-brand-forest">Proposals</h2>
          <p className="text-xs text-brand-forest/70">
            Manage draft and published customer-facing SalesMuse monographs.
          </p>
        </div>
        <button
          onClick={() => onNavigate('composer')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-pink text-white text-xs font-bold uppercase tracking-wider shadow-glow-pink"
        >
          <Plus className="w-4 h-4" />
          <span>Compose New Proposal</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {workspace.proposals.map((prop) => (
          <div
            key={prop.id}
            className="bg-white rounded-2xl p-5 border border-brand-travertine/50 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5"
          >
            <div className="flex items-start sm:items-center gap-4 min-w-0">
              <img
                src={prop.coverImage}
                alt={prop.title}
                className="w-20 h-20 rounded-xl object-cover shrink-0 border border-brand-travertine/40"
              />
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => handleToggleStatus(prop.id)}
                    className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full font-bold ${
                      prop.status === 'Published'
                        ? 'bg-brand-emerald text-white'
                        : 'bg-brand-travertine/50 text-brand-forest'
                    }`}
                  >
                    {prop.status}
                  </button>
                  {prop.isSampleDemo && (
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-brand-pink/10 text-brand-pink font-semibold">
                      Sample Template
                    </span>
                  )}
                  <span className="text-xs text-brand-forest/60">{prop.createdAt}</span>
                </div>
                <h3 className="font-editorial text-2xl font-bold text-brand-forest truncate">
                  {prop.title}
                </h3>
                <p className="text-xs text-brand-forest/70">
                  Client: <strong>{prop.clientName}</strong> • {prop.sections.length} chapters • {prop.upgrades.length} upgrade(s)
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto justify-end shrink-0">
              <button
                onClick={() => handleCopyLink(prop.slug)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-brand-travertine text-xs font-semibold text-brand-forest hover:border-brand-emerald"
              >
                {copiedSlug === prop.slug ? <Check className="w-3.5 h-3.5 text-brand-emerald" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSlug === prop.slug ? 'Copied' : `/p/${prop.slug}`}</span>
              </button>

              <Link
                to={`/p/${prop.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-emerald text-white text-xs font-bold uppercase tracking-wider hover:bg-opacity-90"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>View Customer Page</span>
                <ExternalLink className="w-3 h-3" />
              </Link>

              {workspace.proposals.length > 1 && (
                <button
                  onClick={() => handleDelete(prop.id)}
                  aria-label="Delete proposal"
                  className="p-2 rounded-full text-brand-forest/50 hover:text-brand-pink hover:bg-brand-pink/10 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
