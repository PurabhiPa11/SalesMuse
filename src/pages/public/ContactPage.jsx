import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, CheckCircle2, AlertCircle, ArrowRight, User, Building2, Mail, MessageSquare } from 'lucide-react';
import { luxuryImages } from '../../data/mockData';
import { recordContactEnquiry } from '../../services/storageService';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    category: 'hotel',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.businessName.trim()) nextErrors.businessName = 'Please enter your hotel or travel brand name.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please include a short note (at least 10 characters) about your goals.';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  const validationErrors = validate();

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  setErrors({});

  const savedRecord = recordContactEnquiry(formData);

  if (!savedRecord) {
    alert('Unable to save your enquiry. Please try again.');
    return;
  }

  setSubmittedRecord(savedRecord);
};

  return (
    <div className="bg-brand-cream text-brand-forest min-h-screen">
      <section className="relative pt-32 sm:pt-36 pb-16 md:pb-24 bg-brand-forest text-brand-cream overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={luxuryImages.oceanHero}
            alt="Mediterranean Sea"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-forest/85 to-brand-forest" />
        </div>
        <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-cream/15 border border-brand-travertine/30 text-brand-travertine text-xs font-semibold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-brand-pink" />
            <span>Contact & Demo Request</span>
          </div>
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-medium text-white">
            Start a conversation with{' '}
            <span className="italic text-brand-travertine underline decoration-brand-pink decoration-2 underline-offset-8">
              SalesMuse.
            </span>
          </h1>
          <p className="text-base text-brand-cream/80 font-light max-w-2xl">
            Request a tailored walkthrough of SalesMuse Studio and see how your property or travel brand can turn enquiries into interactive proposals.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Guidance Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-8 border border-brand-travertine/40 shadow-sm space-y-4">
            <h2 className="font-editorial text-2xl font-bold text-brand-forest">
              Explore Before You Connect
            </h2>
            <p className="text-sm text-brand-forest/75 font-light leading-relaxed">
              You can immediately test SalesMuse’s customer-facing experience and Studio workspace right inside this prototype:
            </p>
            <div className="space-y-3 pt-2">
              <Link
                to="/demos/hotel"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-brand-cream/50 border border-brand-travertine/40 hover:border-brand-emerald transition-colors text-xs font-semibold"
              >
                <span>Demo A — Luxury Hotel Proposal</span>
                <ArrowRight className="w-4 h-4 text-brand-pink" />
              </Link>
              <Link
                to="/demos/travel"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-brand-cream/50 border border-brand-travertine/40 hover:border-brand-emerald transition-colors text-xs font-semibold"
              >
                <span>Demo B — Bespoke Travel Proposal</span>
                <ArrowRight className="w-4 h-4 text-brand-pink" />
              </Link>
              <Link
                to="/studio"
                className="flex items-center justify-between p-3.5 rounded-2xl bg-brand-emerald text-brand-cream hover:bg-opacity-95 transition-colors text-xs font-semibold"
              >
                <span>Open SalesMuse Studio Workspace</span>
                <ArrowRight className="w-4 h-4 text-brand-pink" />
              </Link>
            </div>
          </div>

          <div className="rounded-2xl p-5 bg-brand-travertine/25 border border-brand-travertine/60 text-xs text-brand-forest/80 leading-relaxed">
            <strong className="block text-brand-forest uppercase tracking-wider text-[11px] mb-1">
              Prototype Integration Note
            </strong>
            This enquiry form validates and previews submission locally in the frontend prototype. No external CRM, email server, or third-party webhook is currently wired.
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7">
          {!submittedRecord ? (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white rounded-3xl p-8 md:p-10 border border-brand-travertine/50 shadow-luxury space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-forest mb-1.5">
                    Your Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-brand-emerald absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Elena Conti"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-brand-cream/30 border border-brand-travertine focus:outline-none focus:border-brand-emerald text-sm"
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-1 text-xs text-brand-pink flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-forest mb-1.5">
                    Business Name *
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 text-brand-emerald absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      placeholder="e.g. Villa Miramare"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-brand-cream/30 border border-brand-travertine focus:outline-none focus:border-brand-emerald text-sm"
                    />
                  </div>
                  {errors.businessName && (
                    <p className="mt-1 text-xs text-brand-pink flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.businessName}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-forest mb-1.5">
                    Work Email *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-brand-emerald absolute left-3.5 top-3" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="elena@property.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-brand-cream/30 border border-brand-travertine focus:outline-none focus:border-brand-emerald text-sm"
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-xs text-brand-pink flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-forest mb-1.5">
                    Business Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-brand-cream/30 border border-brand-travertine focus:outline-none focus:border-brand-emerald text-sm"
                  >
                    <option value="hotel">Luxury Hotel or Resort</option>
                    <option value="travel">Bespoke Travel Brand / Tour Operator</option>
                    <option value="villa">Private Villa / Estate Portfolio</option>
                    <option value="yacht">Yacht Charter / Aviation Concierge</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-forest mb-1.5">
                  Message & Proposal Goals *
                </label>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-brand-emerald absolute left-3.5 top-3" />
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share how your team currently sends enquiries and what you would like to showcase..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-brand-cream/30 border border-brand-travertine focus:outline-none focus:border-brand-emerald text-sm"
                  />
                </div>
                {errors.message && (
                  <p className="mt-1 text-xs text-brand-pink flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-pink text-white font-semibold text-xs uppercase tracking-widest py-4 rounded-full shadow-glow-pink hover:bg-opacity-95 transition-all"
              >
                <span>Submit Demo Request</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <div className="bg-white rounded-3xl p-8 md:p-12 border border-brand-travertine/50 shadow-luxury text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-brand-emerald text-white mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-brand-pink" />
              </div>
              <h2 className="font-editorial text-3xl font-medium text-brand-forest">
                Demo Request Captured (Prototype Mode)
              </h2>
              <p className="text-sm text-brand-forest/75 max-w-md mx-auto leading-relaxed">
                Thank you, <strong>{submittedRecord.name}</strong> ({submittedRecord.businessName}). Your submission has been validated locally at {submittedRecord.submittedAt}. Connect a backend email/CRM API endpoint to transmit enquiries automatically.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => {
                    setSubmittedRecord(null);
                    setFormData({ name: '', businessName: '', email: '', category: 'hotel', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-full border border-brand-emerald text-brand-emerald text-xs font-bold uppercase tracking-wider"
                >
                  Send Another Message
                </button>
                <Link
                  to="/studio"
                  className="px-6 py-2.5 rounded-full bg-brand-emerald text-brand-cream text-xs font-bold uppercase tracking-wider"
                >
                  Explore Studio Now
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
