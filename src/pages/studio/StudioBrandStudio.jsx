import React, { useState } from 'react';
import { Palette, Check } from 'lucide-react';

export default function StudioBrandStudio({ workspace, onUpdateWorkspace }) {
  const [brand, setBrand] = useState(workspace.brandConfig);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = (nextBrand = brand) => {
    setBrand(nextBrand);
    onUpdateWorkspace({
      ...workspace,
      brandConfig: nextBrand,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1800);
  };

  const fontPreviewClass = brand.displayFont === 'Manrope' ? 'font-sans' : 'font-editorial';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-3xl font-bold text-brand-forest">Brand Studio</h2>
          <p className="text-xs text-brand-forest/70">
            Configure logo, palette, typography, cover style, and photography. Changes immediately apply to new proposals.
          </p>
        </div>
        {savedNotice && (
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-emerald text-white text-xs font-semibold">
            <Check className="w-3.5 h-3.5" /> Saved to Workspace
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-brand-travertine/50 shadow-sm space-y-5">
          {/* Logo Selection */}
          <div className="space-y-2">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-brand-forest">
              Proposal Header Logo
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleSave({ ...brand, logoMode: 'salesmuse' })}
                className={`p-3 rounded-xl border text-xs font-semibold ${
                  brand.logoMode === 'salesmuse'
                    ? 'border-brand-emerald bg-brand-emerald/10 text-brand-emerald'
                    : 'border-brand-travertine/50'
                }`}
              >
                Original SalesMuse Logo
              </button>
              <button
                type="button"
                onClick={() => handleSave({ ...brand, logoMode: 'custom' })}
                className={`p-3 rounded-xl border text-xs font-semibold ${
                  brand.logoMode === 'custom'
                    ? 'border-brand-emerald bg-brand-emerald/10 text-brand-emerald'
                    : 'border-brand-travertine/50'
                }`}
              >
                Custom Brand Logo URL
              </button>
            </div>
            {brand.logoMode === 'custom' && (
              <input
                type="url"
                value={brand.customLogoUrl}
                onChange={(e) => handleSave({ ...brand, customLogoUrl: e.target.value })}
                placeholder="https://example.com/logo.png"
                className="w-full px-3 py-2 rounded-xl border border-brand-travertine text-xs mt-2"
              />
            )}
          </div>

          {/* Brand Colours */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider mb-1">Primary Colour</label>
              <div className="flex items-center gap-2 p-2 rounded-xl border border-brand-travertine">
                <input
                  type="color"
                  value={brand.primaryColor}
                  onChange={(e) => handleSave({ ...brand, primaryColor: e.target.value })}
                  className="w-7 h-7 rounded cursor-pointer border-0"
                />
                <span className="text-xs font-mono">{brand.primaryColor}</span>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider mb-1">Accent / CTA Colour</label>
              <div className="flex items-center gap-2 p-2 rounded-xl border border-brand-travertine">
                <input
                  type="color"
                  value={brand.accentColor}
                  onChange={(e) => handleSave({ ...brand, accentColor: e.target.value })}
                  className="w-7 h-7 rounded cursor-pointer border-0"
                />
                <span className="text-xs font-mono">{brand.accentColor}</span>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider mb-1">Paper / Surface</label>
              <div className="flex items-center gap-2 p-2 rounded-xl border border-brand-travertine">
                <input
                  type="color"
                  value={brand.backgroundColor}
                  onChange={(e) => handleSave({ ...brand, backgroundColor: e.target.value })}
                  className="w-7 h-7 rounded cursor-pointer border-0"
                />
                <span className="text-xs font-mono">{brand.backgroundColor}</span>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider mb-1">Dark Contrast</label>
              <div className="flex items-center gap-2 p-2 rounded-xl border border-brand-travertine">
                <input
                  type="color"
                  value={brand.darkColor}
                  onChange={(e) => handleSave({ ...brand, darkColor: e.target.value })}
                  className="w-7 h-7 rounded cursor-pointer border-0"
                />
                <span className="text-xs font-mono">{brand.darkColor}</span>
              </div>
            </div>
          </div>

          {/* Typography, Visual Style & Cover */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider mb-1">Display Typography</label>
              <select
                value={brand.displayFont}
                onChange={(e) => handleSave({ ...brand, displayFont: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-brand-travertine text-xs"
              >
                <option value="Cormorant Garamond">Cormorant Garamond</option>
                <option value="Manrope">Manrope</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider mb-1">Visual Style</label>
              <select
                value={brand.visualStyle}
                onChange={(e) => handleSave({ ...brand, visualStyle: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-brand-travertine text-xs"
              >
                <option value="Mediterranean Editorial">Mediterranean Editorial</option>
                <option value="Minimalist Sanctuary">Minimalist Sanctuary</option>
                <option value="Heritage Palazzo">Heritage Palazzo</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider mb-1">Cover Design</label>
              <select
                value={brand.coverDesign}
                onChange={(e) => handleSave({ ...brand, coverDesign: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-brand-travertine text-xs"
              >
                <option value="Arch Frame">Arch Frame</option>
                <option value="Full-Bleed Horizon">Full-Bleed Horizon</option>
                <option value="Framed Monograph">Framed Monograph</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider mb-1">Proposal Layout</label>
              <select
                value={brand.layoutPreset}
                onChange={(e) => handleSave({ ...brand, layoutPreset: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-brand-travertine text-xs"
              >
                <option value="Asymmetric Magazine">Asymmetric Magazine</option>
                <option value="Split Chapter Spread">Split Chapter Spread</option>
                <option value="Cinematic Stack">Cinematic Stack</option>
              </select>
            </div>
          </div>

          {/* Photography Picker from Media Library */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider mb-2">
              Signature Cover Photography
            </label>
            <div className="grid grid-cols-4 gap-2">
              {workspace.mediaLibrary.slice(0, 8).map((img) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => handleSave({ ...brand, heroPhotography: img.url })}
                  className={`rounded-lg overflow-hidden h-14 border-2 transition-all ${
                    brand.heroPhotography === img.url ? 'border-brand-pink scale-105' : 'border-transparent opacity-80 hover:opacity-100'
                  }`}
                >
                  <img src={img.url} alt={img.title} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Interactive Proposal Preview */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-xs text-brand-forest/70">
            <span className="flex items-center gap-1.5 font-semibold">
              <Palette className="w-3.5 h-3.5 text-brand-pink" />
              Live Customer Proposal Preview
            </span>
            <span className="font-mono text-[11px]">
              {brand.coverDesign} • {brand.layoutPreset}
            </span>
          </div>

          <div
            className="rounded-3xl overflow-hidden shadow-2xl border border-brand-travertine/60 transition-colors duration-300"
            style={{ backgroundColor: brand.backgroundColor, color: brand.darkColor }}
          >
            {/* Cover Preview */}
            <div className="relative h-72 sm:h-80 overflow-hidden bg-brand-forest">
              <img
                src={brand.heroPhotography}
                alt="Cover Preview"
                className={`w-full h-full object-cover ${
                  brand.coverDesign === 'Arch Frame' ? 'p-4 pb-0 rounded-t-[180px]' : ''
                }`}
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(to top, ${brand.darkColor} 5%, transparent 65%)`,
                }}
              />
              <div className="absolute top-5 left-5 flex items-center gap-2.5">
                <img
                  src={brand.logoMode === 'custom' && brand.customLogoUrl ? brand.customLogoUrl : '/assets/logo/salesmuse-logo.png'}
                  alt="Preview Logo"
                  className="h-9 w-9 object-contain"
                />
                <span className="text-white text-xs font-semibold tracking-wider uppercase">
                  {workspace.businessProfile.businessName}
                </span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <span
                  className="inline-block text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full text-white"
                  style={{ backgroundColor: brand.primaryColor }}
                >
                  {brand.visualStyle}
                </span>
                <h3 className={`${fontPreviewClass} text-3xl sm:text-4xl font-medium`}>
                  Bespoke Mediterranean Proposal
                </h3>
                <p className="text-xs opacity-80">
                  Prepared exclusively for your stay • {brand.layoutPreset}
                </p>
              </div>
            </div>

            {/* Inner Editorial Preview */}
            <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest font-bold" style={{ color: brand.primaryColor }}>
                  Typography & Accent Harmony
                </p>
                <h4 className={`${fontPreviewClass} text-2xl font-bold mt-0.5`}>
                  {brand.displayFont} Display Heading
                </h4>
                <p className="text-xs opacity-70 mt-1">
                  Clean body copy paired with custom primary & interactive accents.
                </p>
              </div>
              <button
                type="button"
                className="px-5 py-2.5 rounded-full text-white text-xs font-bold uppercase tracking-wider shrink-0"
                style={{ backgroundColor: brand.accentColor }}
              >
                Explore Proposal
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
