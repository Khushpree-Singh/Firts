import React, { useState } from 'react';
import { MemoryPhoto } from '../types';
import { INITIAL_MEMORIES } from '../data/initialData';
import { Camera, Image as ImageIcon, Plus, Filter, Sparkles, X } from 'lucide-react';

export const PhotoGallery: React.FC = () => {
  const [memories, setMemories] = useState<MemoryPhoto[]>(() => {
    const saved = localStorage.getItem('khushpreet_birthday_memories');
    return saved ? JSON.parse(saved) : INITIAL_MEMORIES;
  });

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [selectedImage, setSelectedImage] = useState<MemoryPhoto | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState<MemoryPhoto['category']>('Celebrations');

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim()) return;

    const newMem: MemoryPhoto = {
      id: Date.now().toString(),
      title: title.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      imageUrl: imageUrl.trim(),
      caption: caption.trim() || 'A cherished memory on Khushpreet’s special birthday!',
      category,
    };

    const updated = [newMem, ...memories];
    setMemories(updated);
    localStorage.setItem('khushpreet_birthday_memories', JSON.stringify(updated));

    setTitle('');
    setImageUrl('');
    setCaption('');
    setIsAddingNew(false);
  };

  const filteredMemories = memories.filter((m) => {
    if (activeCategory === 'All') return true;
    return m.category === activeCategory;
  });

  return (
    <div className="bg-slate-900/80 rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
            Memory Gallery
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Khushpreet’s Moments & Milestones 📸
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            A visual journey celebrating life, laughter, travels, and unforgettable memories!
          </p>
        </div>

        <button
          onClick={() => setIsAddingNew(!isAddingNew)}
          className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-slate-950 font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer"
        >
          {isAddingNew ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          <span>{isAddingNew ? 'Close Form' : 'Add Memory Photo'}</span>
        </button>
      </div>

      {/* Add Memory Form */}
      {isAddingNew && (
        <form onSubmit={handleAddMemory} className="p-5 bg-slate-950/90 rounded-2xl border border-amber-500/30 space-y-4">
          <h3 className="font-bold text-sm text-amber-300 flex items-center gap-2">
            <Camera className="w-4 h-4 text-amber-400" />
            <span>Add a New Birthday Memory Photo</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Memory Title *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Birthday Party 2026"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              >
                <option value="Celebrations">Celebrations</option>
                <option value="Travel">Travel</option>
                <option value="Milestones">Milestones</option>
                <option value="Fun Times">Fun Times</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Image URL *
            </label>
            <input
              type="url"
              required
              placeholder="https://images.unsplash.com/..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Caption
            </label>
            <input
              type="text"
              placeholder="Short description of this moment..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs cursor-pointer"
          >
            Save Memory Photo
          </button>
        </form>
      )}

      {/* Categories Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {['All', 'Celebrations', 'Travel', 'Milestones', 'Fun Times'].map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`text-xs px-3.5 py-1.5 rounded-full font-medium transition-all whitespace-nowrap ${
              activeCategory === cat
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Memories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredMemories.map((m) => (
          <div
            key={m.id}
            onClick={() => setSelectedImage(m)}
            className="group bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-lg cursor-pointer transform hover:-translate-y-1 transition-all"
          >
            <div className="relative h-48 overflow-hidden bg-slate-900">
              <img
                src={m.imageUrl}
                alt={m.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <span className="absolute top-3 right-3 text-[10px] bg-slate-950/80 backdrop-blur-md text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-500/30 font-semibold">
                {m.category}
              </span>
            </div>

            <div className="p-4">
              <span className="text-[10px] text-slate-400 font-mono block mb-1">
                {m.date}
              </span>
              <h4 className="font-bold text-white text-sm group-hover:text-amber-400 transition-colors">
                {m.title}
              </h4>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                {m.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Image Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative bg-slate-900 border border-amber-500/30 rounded-3xl max-w-2xl w-full p-6 shadow-2xl overflow-hidden">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 bg-slate-800 text-slate-300 hover:text-white rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="rounded-2xl overflow-hidden max-h-96 bg-black mb-4 flex items-center justify-center">
              <img
                src={selectedImage.imageUrl}
                alt={selectedImage.title}
                referrerPolicy="no-referrer"
                className="max-h-96 w-full object-contain"
              />
            </div>

            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-bold text-white">{selectedImage.title}</h3>
              <span className="text-xs bg-amber-500/10 text-amber-400 border border-amber-500/30 px-3 py-1 rounded-full font-bold">
                {selectedImage.category}
              </span>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              {selectedImage.caption}
            </p>

            <span className="text-xs text-slate-500 font-mono">
              Date: {selectedImage.date}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
