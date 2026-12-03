import React, { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onOpenDemo }) {
  const [legalModal, setLegalModal] = useState(null);

  return (
    <footer className="bg-brand-forest border-t border-brand-travertine/20 text-brand-cream relative z-10 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand Info & EXACT LOGO */}
          <div className="lg:col-span-5 space-y-6">
            <a href="#" className="flex items-center gap-3">
              <div className="relative h-12 w-12 rounded-full overflow-hidden flex items-center justify-center bg-transparent">
                <img
                  src="/assets/logo/salesmuse-logo.png"
                  alt="SalesMuse"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-editorial text-3xl font-bold tracking-tight text-brand-cream">
                  SalesMuse
                </span>
                <span className="text-[10px] tracking-[0.24em] uppercase font-sans font-semibold text-brand-travertine -mt-1">
                  Spatial Sales Intelligence
                </span>
              </div>
            </a>

            <p className="text-sm text-brand-cream/70 font-light leading-relaxed max-w-sm">
              The AI-powered visual sales platform for world-class luxury hotels, private island resorts, and bespoke travel curators.
            </p>

            <div className="flex items-center gap-4 text-brand-travertine">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="p-2.5 rounded-full bg-brand-cream/5 hover:bg-brand-cream/15 text-brand-cream hover:text-brand-pink transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2.5 rounded-full bg-brand-cream/5 hover:bg-brand-cream/15 text-brand-cream hover:text-brand-pink transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X Twitter" className="p-2.5 rounded-full bg-brand-cream/5 hover:bg-brand-cream/15 text-brand-cream hover:text-brand-pink transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links: Platform */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="text-xs uppercase tracking-widest text-brand-travertine font-bold">
              Platform
            </h5>
            <ul className="space-y-2.5 text-sm text-brand-cream/75">
              <li><a href="#platform" className="hover:text-brand-pink transition-colors">AI Composer</a></li>
              <li><a href="#platform" className="hover:text-brand-pink transition-colors">Brand Studio</a></li>
              <li><a href="#platform" className="hover:text-brand-pink transition-colors">Experience Vault</a></li>
              <li><a href="#platform" className="hover:text-brand-pink transition-colors">3D Monograph</a></li>
            </ul>
          </div>

          {/* Quick Links: Solutions */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="text-xs uppercase tracking-widest text-brand-travertine font-bold">
              Solutions
            </h5>
            <ul className="space-y-2.5 text-sm text-brand-cream/75">
              <li><a href="#solutions" className="hover:text-brand-pink transition-colors">Hotels & Resorts</a></li>
              <li><a href="#solutions" className="hover:text-brand-pink transition-colors">Travel Brands</a></li>
              <li><a href="#solutions" className="hover:text-brand-pink transition-colors">Private Aviation</a></li>
              <li><a href="#solutions" className="hover:text-brand-pink transition-colors">Yacht Charters</a></li>
            </ul>
          </div>

          {/* Quick Links: Company */}
          <div className="lg:col-span-3 space-y-4">
            <h5 className="text-xs uppercase tracking-widest text-brand-travertine font-bold">
              Bespoke Walkthrough
            </h5>
            <p className="text-xs text-brand-cream/70 leading-relaxed">
              Experience a custom proposal created using your property’s live images and inventory.
            </p>
            <button
              onClick={onOpenDemo}
              className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-wider text-brand-pink hover:text-white transition-colors"
            >
              <span>Schedule VIP Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 border-t border-brand-travertine/15 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-cream/60 gap-4">
          <p className="text-center sm:text-left">© {CURRENT_YEAR} SalesMuse Inc. All rights reserved. Mediterranean Editorial Edition.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => setLegalModal('privacy')} className="hover:text-brand-travertine transition-colors">
              Privacy Policy
            </button>
            <button onClick={() => setLegalModal('terms')} className="hover:text-brand-travertine transition-colors">
              Terms and Conditions
            </button>
            <button onClick={onOpenDemo} className="hover:text-brand-pink transition-colors">
              Contact
            </button>
          </div>
        </div>
      </div>

      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-forest/80 backdrop-blur-sm" onClick={() => setLegalModal(null)}>
          <div
            className="bg-brand-cream text-brand-forest rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-brand-travertine space-y-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLegalModal(null)}
              aria-label="Close legal dialog"
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-brand-travertine/30 text-brand-forest/70"
            >
              <X className="w-4 h-4" />
            </button>
            <h4 className="font-editorial text-2xl font-bold">
              {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms and Conditions'}
            </h4>
            <p className="text-xs text-brand-forest/80 leading-relaxed">
              {legalModal === 'privacy'
                ? 'SalesMuse respects the confidentiality of every hospitality partner and guest enquiry. All property catalogues, bespoke client dossiers, and contact submissions are encrypted and handled strictly under GDPR and enterprise hospitality privacy standards.'
                : 'Access to the SalesMuse spatial proposal platform, brand intelligence tools, and interactive 3D monograph assets is licensed per authorized hospitality group or bespoke travel agency.'}
            </p>
            <button
              onClick={() => setLegalModal(null)}
              className="px-5 py-2 rounded-full bg-brand-emerald text-brand-cream text-xs font-semibold uppercase tracking-wider"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
