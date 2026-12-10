import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, FileText, Cookie, ArrowLeft } from 'lucide-react';

const LEGAL_CONTENT = {
  privacy: {
    icon: Shield,
    title: 'Privacy Policy',
    subtitle: 'Initial Draft — Placeholder Legal Disclosures',
    sections: [
      {
        heading: '1. Data Controller Information',
        body: 'This Privacy Policy governs the SalesMuse platform operated by [Company Legal Name], located at [Registered Company Address]. For privacy enquiries, contact [Privacy Contact Email].',
      },
      {
        heading: '2. Information Processed in This Prototype',
        body: 'In the current frontend prototype, workspace settings, sample proposals, and enquiry submissions are stored locally in your browser via localStorage. No external CRM, database, or third-party marketing trackers receive form submissions unless explicitly integrated in a future deployment.',
      },
      {
        heading: '3. Future Production Integrations',
        body: 'When connected to production backend services, property catalogues, customer enquiry details, and proposal engagement telemetry will be processed solely under [Applicable Data Processing Agreement / Jurisdiction Terms].',
      },
    ],
  },
  terms: {
    icon: FileText,
    title: 'Terms of Service',
    subtitle: 'Initial Draft — Placeholder Commercial Terms',
    sections: [
      {
        heading: '1. Scope & Contracting Entity',
        body: 'These Terms of Service outline access to the SalesMuse web platform and SalesMuse Studio provided by [Company Legal Name], registered in [Jurisdiction / Registration Number].',
      },
      {
        heading: '2. Prototype & Sample Data Notice',
        body: 'All sample properties, pricing figures, itineraries, and AI-assisted draft generations displayed in the public demonstrations (/demos/hotel, /demos/travel) and initial Studio workspace are fictional demonstration assets and do not constitute binding travel or hospitality offers.',
      },
      {
        heading: '3. Customer-Facing Proposals',
        body: 'Hospitality and travel businesses using SalesMuse Studio remain solely responsible for verifying room availability, pricing accuracy, licensing of uploaded photography, and fulfillment of confirmed bookings.',
      },
    ],
  },
  cookies: {
    icon: Cookie,
    title: 'Cookie & Local Storage Policy',
    subtitle: 'Initial Draft — Browser Storage Overview',
    sections: [
      {
        heading: '1. Essential Browser Storage',
        body: 'SalesMuse currently uses browser localStorage (under key "salesmuse_studio_workspace_v1") strictly to preserve your Studio onboarding configuration, editable Experience Catalogue, Brand Studio styling, and published sample proposals across page reloads.',
      },
      {
        heading: '2. Analytics & Third-Party Cookies',
        body: 'No third-party advertising or cross-site tracking cookies are active in this prototype. Production analytics integrations will be documented here with consent controls prior to activation by [Company Legal Name].',
      },
    ],
  },
};

export default function LegalPage({ type = 'privacy' }) {
  const doc = LEGAL_CONTENT[type] || LEGAL_CONTENT.privacy;
  const Icon = doc.icon;

  return (
    <div className="bg-brand-cream text-brand-forest pt-28 pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 md:px-12 space-y-10">
        <div className="space-y-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-emerald hover:text-brand-pink transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center gap-3 pt-2">
            <div className="w-10 h-10 rounded-xl bg-brand-emerald text-brand-cream flex items-center justify-center">
              <Icon className="w-5 h-5 text-brand-pink" />
            </div>
            <div>
              <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-brand-forest">
                {doc.title}
              </h1>
              <p className="text-xs font-mono uppercase tracking-wider text-brand-emerald">
                {doc.subtitle}
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-brand-travertine/30 border border-brand-travertine text-xs text-brand-forest/80 leading-relaxed">
          <strong>Placeholder Notice:</strong> Bracketed fields (such as <code>[Company Legal Name]</code> and <code>[Registered Company Address]</code>) are intentional placeholders awaiting final corporate details and formal legal review.
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-10 border border-brand-travertine/50 shadow-sm space-y-8">
          {doc.sections.map((sec) => (
            <div key={sec.heading} className="space-y-2">
              <h2 className="font-editorial text-2xl font-bold text-brand-forest">{sec.heading}</h2>
              <p className="text-sm text-brand-forest/80 leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 text-xs font-semibold">
          <Link to="/privacy" className="text-brand-emerald hover:text-brand-pink">Privacy Policy</Link>
          <span className="text-brand-travertine">•</span>
          <Link to="/terms" className="text-brand-emerald hover:text-brand-pink">Terms of Service</Link>
          <span className="text-brand-travertine">•</span>
          <Link to="/cookies" className="text-brand-emerald hover:text-brand-pink">Cookie Policy</Link>
        </div>
      </div>
    </div>
  );
}
