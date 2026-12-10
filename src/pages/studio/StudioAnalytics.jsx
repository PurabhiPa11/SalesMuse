import React from 'react';
import { BarChart3, Eye, Sparkles, CheckCircle2 } from 'lucide-react';

export default function StudioAnalytics({ workspace }) {
  const totalLoggedValue = workspace.customerEnquiries.reduce(
    (sum, e) => sum + Number(e.totalValue || 0),
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-3xl font-bold text-brand-forest">Analytics</h2>
          <p className="text-xs text-brand-forest/70">
            Live local prototype enquiry totals paired with illustrative sample engagement telemetry.
          </p>
        </div>
        <span className="px-3 py-1 rounded-full bg-brand-travertine/40 text-brand-forest text-[11px] font-mono font-semibold">
          Demo Telemetry + Local Submissions
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-2xl p-6 border border-brand-travertine/50 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-emerald mb-2">
            <CheckCircle2 className="w-4 h-4 text-brand-pink" />
            <span>Logged Customer Value</span>
          </div>
          <p className="font-editorial text-4xl font-bold text-brand-forest">
            €{totalLoggedValue.toLocaleString()}
          </p>
          <p className="text-[11px] text-brand-forest/65 mt-1">
            From {workspace.customerEnquiries.length} recorded customer selection(s)
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-brand-travertine/50 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-emerald mb-2">
            <Eye className="w-4 h-4 text-brand-pink" />
            <span>Sample Avg. Read Time</span>
          </div>
          <p className="font-editorial text-4xl font-bold text-brand-forest">6m 24s</p>
          <p className="text-[11px] text-brand-forest/65 mt-1">
            Illustrative sample metric (awaiting live telemetry backend)
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-brand-travertine/50 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-emerald mb-2">
            <Sparkles className="w-4 h-4 text-brand-pink" />
            <span>Active Published Routes</span>
          </div>
          <p className="font-editorial text-4xl font-bold text-brand-forest">
            {workspace.proposals.filter((p) => p.status === 'Published').length}
          </p>
          <p className="text-[11px] text-brand-forest/65 mt-1">
            Shareable /p/:slug proposals in workspace
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-brand-travertine/50 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-brand-emerald" />
          <h3 className="font-editorial text-2xl font-bold text-brand-forest">
            Customer Selection & Enquiry Log
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-brand-travertine/60 text-brand-forest/65 uppercase tracking-wider text-[10px]">
                <th className="py-3 pr-4">Client</th>
                <th className="py-3 pr-4">Proposal</th>
                <th className="py-3 pr-4">Selected Upgrades</th>
                <th className="py-3 pr-4">Value</th>
                <th className="py-3">Recorded</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-travertine/30">
              {workspace.customerEnquiries.map((enq) => (
                <tr key={enq.id}>
                  <td className="py-3.5 pr-4 font-semibold text-brand-forest">{enq.clientName}</td>
                  <td className="py-3.5 pr-4 text-brand-forest/80">{enq.proposalTitle}</td>
                  <td className="py-3.5 pr-4 text-brand-pink">
                    {enq.selectedUpgradeTitles?.length ? enq.selectedUpgradeTitles.join(', ') : 'Core Package Only'}
                  </td>
                  <td className="py-3.5 pr-4 font-bold text-brand-emerald">
                    €{Number(enq.totalValue || 0).toLocaleString()}
                  </td>
                  <td className="py-3.5 text-brand-forest/60">{enq.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
