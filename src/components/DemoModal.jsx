import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Sparkles, CheckCircle, ArrowRight, Mail, User, Globe } from 'lucide-react';
import confetti from 'canvas-confetti';
import { recordDemoRequest } from '../services/storageService';

export default function DemoModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    propertyType: 'hotel',
    propertyUrl: ''
  });

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
  e.preventDefault();

  const savedRecord = recordDemoRequest(formData);

  if (!savedRecord) {
    alert('Unable to save your request. Please try again.');
    return;
  }

  setSubmitted(true);

  confetti({
    particleCount: 80,
    spread: 60,
    origin: { y: 0.6 },
    colors: ['#075B42', '#FFF1E3', '#F32683', '#DCC8AD']
  });
};

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-brand-forest/80 backdrop-blur-md"
      />

      {/* Modal Dialog */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative z-10 w-full max-w-lg bg-brand-cream rounded-3xl shadow-2xl border border-brand-travertine p-8 md:p-10 text-brand-forest overflow-hidden"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full text-brand-forest/60 hover:text-brand-forest hover:bg-brand-travertine/30 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-emerald/10 text-brand-emerald text-xs font-semibold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-brand-pink" />
                <span>Executive Demonstration</span>
              </div>
              <h3 className="font-editorial text-3xl font-medium text-brand-forest">
                Experience SalesMuse for your property.
              </h3>
              <p className="text-xs text-brand-forest/75 font-light mt-1">
                Receive a private walkthrough demonstrating a live proposal built with your suite imagery.
              </p>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold uppercase tracking-wider text-[11px] mb-1.5 text-brand-forest">
                  Your Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-brand-emerald absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Countess Beatrice Rossi"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-brand-travertine focus:outline-none focus:border-brand-emerald"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold uppercase tracking-wider text-[11px] mb-1.5 text-brand-forest">
                  Corporate Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-brand-emerald absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="beatrice@santacaterina.it"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-brand-travertine focus:outline-none focus:border-brand-emerald"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold uppercase tracking-wider text-[11px] mb-1.5 text-brand-forest">
                    Brand / Hotel Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Hotel Santa Caterina"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-brand-travertine focus:outline-none focus:border-brand-emerald"
                  />
                </div>
                <div>
                  <label className="block font-semibold uppercase tracking-wider text-[11px] mb-1.5 text-brand-forest">
                    Category
                  </label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-brand-travertine focus:outline-none focus:border-brand-emerald"
                  >
                    <option value="hotel">Luxury Hotel / Resort</option>
                    <option value="travel">Bespoke Travel Brand</option>
                    <option value="yacht">Private Yacht Charter</option>
                    <option value="estate">Private Island / Estate</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold uppercase tracking-wider text-[11px] mb-1.5 text-brand-forest">
                  Website / Portfolio URL
                </label>
                <div className="relative">
                  <Globe className="w-4 h-4 text-brand-emerald absolute left-3.5 top-3" />
                  <input
                    type="url"
                    value={formData.propertyUrl}
                    onChange={(e) => setFormData({ ...formData, propertyUrl: e.target.value })}
                    placeholder="https://www.hotelsantacaterina.it"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-brand-travertine focus:outline-none focus:border-brand-emerald"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-brand-pink text-white font-semibold text-xs uppercase tracking-widest py-3.5 rounded-full shadow-glow-pink hover:bg-opacity-95 transition-all transform hover:-translate-y-0.5"
            >
              <span>Request Personalised Demonstration</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-brand-emerald text-brand-cream mx-auto flex items-center justify-center shadow-luxury">
              <CheckCircle className="w-8 h-8 text-brand-pink" />
            </div>
            <h3 className="font-editorial text-3xl font-medium text-brand-forest">
              Demonstration Reserved
            </h3>
            <p className="text-sm text-brand-forest/75 font-light max-w-sm mx-auto">
              Thank you, {formData.name || 'valued partner'}. Our luxury solutions director will prepare a tailored 3D monograph sample for <strong className="text-brand-emerald">{formData.company || 'your brand'}</strong> within 24 hours.
            </p>
            <div className="pt-4">
              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-full bg-brand-forest text-brand-cream text-xs uppercase font-bold tracking-wider hover:bg-brand-emerald transition-colors"
              >
                Return to Exploration
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
