import React, { useState } from 'react';
import { RefreshCw, Check, Server, AlertTriangle } from 'lucide-react';
import { resetWorkspace } from '../../services/storageService';

export default function StudioSettings({ workspace, onUpdateWorkspace, onStartOnboarding }) {
  const [businessName, setBusinessName] = useState(workspace.businessProfile.businessName);
  const [location, setLocation] = useState(workspace.businessProfile.location);
  const [tagline, setTagline] = useState(workspace.businessProfile.tagline);
  const [saved, setSaved] = useState(false);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    onUpdateWorkspace({
      ...workspace,
      businessProfile: {
        ...workspace.businessProfile,
        businessName,
        location,
        tagline,
      },
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  const handleResetDemo = () => {
    const fresh = resetWorkspace();
    onUpdateWorkspace(fresh);
    setBusinessName(fresh.businessProfile.businessName);
    setLocation(fresh.businessProfile.location);
    setTagline(fresh.businessProfile.tagline);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="font-editorial text-3xl font-bold text-brand-forest">Workspace Settings</h2>
        <p className="text-xs text-brand-forest/70">
          Manage business configuration, onboarding mode, and prototype data persistence.
        </p>
      </div>

      <form onSubmit={handleSaveProfile} className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-travertine/50 shadow-sm space-y-5 text-xs">
        <h3 className="font-editorial text-2xl font-bold text-brand-forest">Business Profile</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">Business Name</label>
            <input
              type="text"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-brand-travertine"
            />
          </div>
          <div>
            <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">Location / Destinations</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-brand-travertine"
            />
          </div>
        </div>
        <div>
          <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">Tagline</label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-travertine"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={onStartOnboarding}
            className="px-5 py-2.5 rounded-full border border-brand-emerald text-brand-emerald font-bold uppercase tracking-wider"
          >
            Re-run Business Onboarding (Switch Hotel / Travel)
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-brand-emerald text-white font-bold uppercase tracking-wider"
          >
            {saved && <Check className="w-3.5 h-3.5" />}
            <span>{saved ? 'Saved' : 'Save Settings'}</span>
          </button>
        </div>
      </form>

      {/* Integration Architecture Readiness */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-travertine/50 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Server className="w-4 h-4 text-brand-emerald" />
          <h3 className="font-editorial text-2xl font-bold text-brand-forest">
            Backend & API Integration Status
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {[
            { name: 'Workspace & Catalogue Persistence', status: 'Browser localStorage (Prototype Active)' },
            { name: 'AI Proposal Generation Engine', status: 'Demo / Mock Composition (Requires LLM Backend)' },
            { name: 'PMS / Booking Availability & Payments', status: 'Not Connected (Requires Backend Integration)' },
            { name: 'CRM & Email Notification Delivery', status: 'Not Connected (Requires Server Webhook/SMTP)' },
          ].map((item) => (
            <div key={item.name} className="p-3.5 rounded-xl bg-brand-cream/40 border border-brand-travertine/50">
              <p className="font-bold text-brand-forest">{item.name}</p>
              <p className="text-[11px] text-brand-emerald font-mono mt-0.5">{item.status}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Reset Demo Data */}
      <div className="rounded-2xl p-5 bg-brand-travertine/25 border border-brand-travertine flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-brand-pink shrink-0 mt-0.5" />
          <div className="text-xs">
            <p className="font-bold text-brand-forest">Reset Prototype Data</p>
            <p className="text-brand-forest/70">Restore default sample hotel catalogue, brand styling, and demo proposals.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleResetDemo}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-brand-forest/30 text-xs font-bold uppercase tracking-wider hover:bg-white"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Workspace</span>
        </button>
      </div>
    </div>
  );
}
