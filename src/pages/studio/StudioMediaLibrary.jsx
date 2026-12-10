import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';

export default function StudioMediaLibrary({ workspace, onUpdateWorkspace }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Architecture');
  const [url, setUrl] = useState('');

  const handleAddMedia = (e) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;
    const nextMedia = [
      { id: `m-${Date.now()}`, title: title.trim(), category, url: url.trim() },
      ...workspace.mediaLibrary,
    ];
    onUpdateWorkspace({ ...workspace, mediaLibrary: nextMedia });
    setTitle('');
    setUrl('');
  };

  const handleRemove = (id) => {
    onUpdateWorkspace({
      ...workspace,
      mediaLibrary: workspace.mediaLibrary.filter((m) => m.id !== id),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-editorial text-3xl font-bold text-brand-forest">Media Library</h2>
        <p className="text-xs text-brand-forest/70">
          Curated photography available across Brand Studio and your Experience Catalogue.
        </p>
      </div>

      <form
        onSubmit={handleAddMedia}
        className="bg-white rounded-2xl p-5 border border-brand-travertine/50 shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-3 items-end text-xs"
      >
        <div className="sm:col-span-4">
          <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">Asset Title</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Ravello Sunset Balcony"
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-travertine"
          />
        </div>
        <div className="sm:col-span-3">
          <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">Tag</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-brand-travertine"
          >
            <option>Architecture</option>
            <option>Suites</option>
            <option>Dining</option>
            <option>Spa</option>
            <option>Coastline</option>
            <option>Experiences</option>
          </select>
        </div>
        <div className="sm:col-span-3">
          <label className="block font-bold uppercase tracking-wider text-[10px] mb-1">Image URL</label>
          <input
            type="url"
            required
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://images.unsplash.com/..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-brand-travertine"
          />
        </div>
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-brand-emerald text-white font-bold uppercase tracking-wider"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </form>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {workspace.mediaLibrary.map((asset) => (
          <div
            key={asset.id}
            className="bg-white rounded-2xl overflow-hidden border border-brand-travertine/50 shadow-sm group relative"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img src={asset.url} alt={asset.title} loading="lazy" className="w-full h-full object-cover" />
            </div>
            <div className="p-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-bold text-brand-forest truncate">{asset.title}</p>
                <p className="text-[10px] font-mono uppercase text-brand-emerald">{asset.category}</p>
              </div>
              {workspace.mediaLibrary.length > 4 && (
                <button
                  onClick={() => handleRemove(asset.id)}
                  aria-label="Remove media"
                  className="p-1.5 rounded-full text-brand-forest/40 hover:text-brand-pink"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
