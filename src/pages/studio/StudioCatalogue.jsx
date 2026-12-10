import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Check, X } from 'lucide-react';
import { HOTEL_CATEGORIES, TRAVEL_CATEGORIES } from '../../services/storageService';

export default function StudioCatalogue({ workspace, onUpdateWorkspace }) {
  const isTravel = workspace.businessProfile.type === 'travel';
  const categories = isTravel ? TRAVEL_CATEGORIES : HOTEL_CATEGORIES;

  const [filterCategory, setFilterCategory] = useState('All');
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const emptyForm = {
    category: categories[0],
    title: '',
    subtitle: '',
    description: '',
    price: 1200,
    unit: isTravel ? 'per package' : 'per night',
    image: workspace.mediaLibrary[0]?.url || '',
    isUpgrade: false,
  };

  const [form, setForm] = useState(emptyForm);

  const visibleItems =
    filterCategory === 'All'
      ? workspace.catalogue
      : workspace.catalogue.filter((i) => i.category === filterCategory);

  const handleOpenAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const handleOpenEdit = (item) => {
    setEditingId(item.id);
    setForm({
      category: item.category,
      title: item.title,
      subtitle: item.subtitle || '',
      description: item.description || '',
      price: item.price || 0,
      unit: item.unit || '',
      image: item.image || workspace.mediaLibrary[0]?.url || '',
      isUpgrade: Boolean(item.isUpgrade),
    });
    setShowForm(true);
  };

  const handleSaveItem = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    let nextCatalogue;
    if (editingId) {
      nextCatalogue = workspace.catalogue.map((item) =>
        item.id === editingId
          ? { ...item, ...form, price: Number(form.price || 0) }
          : item
      );
    } else {
      const newItem = {
        id: `cat-${Date.now()}`,
        ...form,
        price: Number(form.price || 0),
      };
      nextCatalogue = [newItem, ...workspace.catalogue];
    }

    onUpdateWorkspace({ ...workspace, catalogue: nextCatalogue });
    setShowForm(false);
    setEditingId(null);
  };

  const handleDelete = (id) => {
    onUpdateWorkspace({
      ...workspace,
      catalogue: workspace.catalogue.filter((i) => i.id !== id),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-editorial text-3xl font-bold text-brand-forest">
            Experience Catalogue
          </h2>
          <p className="text-xs text-brand-forest/70">
            Showing <strong>{isTravel ? 'Luxury Travel Brand' : 'Hotel & Resort'}</strong> catalogue taxonomy. Add, edit, or remove items used by the AI Composer.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-pink text-white text-xs font-bold uppercase tracking-wider shadow-glow-pink"
        >
          <Plus className="w-4 h-4" />
          <span>Add Catalogue Entry</span>
        </button>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {['All', ...categories].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              filterCategory === cat
                ? 'bg-brand-emerald text-white'
                : 'bg-white border border-brand-travertine/50 text-brand-forest/75 hover:border-brand-emerald'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Add / Edit Modal Drawer Card */}
      {showForm && (
        <form
          onSubmit={handleSaveItem}
          className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-brand-emerald/40 shadow-luxury space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-editorial text-2xl font-bold text-brand-forest">
              {editingId ? 'Edit Catalogue Entry' : 'New Catalogue Entry'}
            </h3>
            <button type="button" onClick={() => setShowForm(false)} className="p-1.5 text-brand-forest/60">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div>
              <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-brand-travertine"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">Title *</label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. Cliffside Horizon Villa"
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-travertine"
              />
            </div>
            <div>
              <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">Price (EUR)</label>
              <input
                type="number"
                min="0"
                required
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-travertine"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">Subtitle / Specification</label>
              <input
                type="text"
                value={form.subtitle}
                onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                placeholder="e.g. 180 sq.m • Private Sea Terrace"
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-travertine"
              />
            </div>
            <div>
              <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">Pricing Unit</label>
              <input
                type="text"
                value={form.unit}
                onChange={(e) => setForm({ ...form, unit: e.target.value })}
                placeholder="e.g. per night / per charter"
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-travertine"
              />
            </div>
          </div>

          <div className="text-xs">
            <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">Editorial Description</label>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe the guest experience..."
              className="w-full px-3.5 py-2 rounded-xl border border-brand-travertine"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={form.isUpgrade}
                onChange={(e) => setForm({ ...form, isUpgrade: e.target.checked })}
                className="rounded text-brand-pink"
              />
              <span>Offer as Optional Customer Upgrade in Proposals</span>
            </label>

            <div className="flex items-center gap-2">
              <select
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="px-3 py-2 rounded-xl border border-brand-travertine text-xs max-w-[200px]"
              >
                {workspace.mediaLibrary.map((m) => (
                  <option key={m.id} value={m.url}>{m.title}</option>
                ))}
              </select>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-brand-emerald text-white text-xs font-bold uppercase tracking-wider"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{editingId ? 'Save Changes' : 'Add Entry'}</span>
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Catalogue Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl overflow-hidden border border-brand-travertine/50 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="h-44 relative overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 flex gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-brand-forest/85 text-white text-[10px] font-semibold uppercase">
                    {item.category}
                  </span>
                  {item.isUpgrade && (
                    <span className="px-2.5 py-0.5 rounded-full bg-brand-pink text-white text-[10px] font-semibold uppercase">
                      Upgrade
                    </span>
                  )}
                </div>
              </div>
              <div className="p-5 space-y-1.5">
                <h4 className="font-editorial text-xl font-bold text-brand-forest">{item.title}</h4>
                <p className="text-[11px] font-semibold text-brand-emerald">{item.subtitle}</p>
                <p className="text-xs text-brand-forest/70 line-clamp-2 leading-relaxed">{item.description}</p>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-brand-travertine/40 flex items-center justify-between bg-brand-cream/25">
              <div>
                <span className="font-editorial text-2xl font-bold text-brand-forest">
                  €{Number(item.price || 0).toLocaleString()}
                </span>
                <span className="text-[10px] text-brand-forest/60 ml-1">{item.unit}</span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleOpenEdit(item)}
                  aria-label="Edit item"
                  className="p-2 rounded-full hover:bg-brand-emerald/10 text-brand-emerald"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  aria-label="Delete item"
                  className="p-2 rounded-full hover:bg-brand-pink/10 text-brand-pink"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
