import React, { useState, useEffect } from 'react';
import { Wish } from '../types';
import { INITIAL_WISHES } from '../data/initialData';
import { Heart, Send, MessageSquare, Filter, Sparkles, UserCheck } from 'lucide-react';

export const GuestbookWishWall: React.FC = () => {
  const [wishes, setWishes] = useState<Wish[]>(() => {
    const saved = localStorage.getItem('khushpreet_birthday_wishes');
    return saved ? JSON.parse(saved) : INITIAL_WISHES;
  });

  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [senderName, setSenderName] = useState('');
  const [relationship, setRelationship] = useState<Wish['relationship']>('Friend');
  const [message, setMessage] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('🥳');
  const [selectedTheme, setSelectedTheme] = useState('from-amber-500/20 to-orange-500/20 border-amber-500/30');

  useEffect(() => {
    localStorage.setItem('khushpreet_birthday_wishes', JSON.stringify(wishes));
  }, [wishes]);

  const handleLikeWish = (id: string) => {
    setWishes((prev) =>
      prev.map((w) => (w.id === id ? { ...w, likes: w.likes + 1 } : w))
    );
  };

  const handleSubmitWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) return;

    const newWish: Wish = {
      id: Date.now().toString(),
      senderName: senderName.trim(),
      relationship,
      message: message.trim(),
      emoji: selectedEmoji,
      cardColor: selectedTheme,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      likes: 1,
    };

    setWishes([newWish, ...wishes]);
    setSenderName('');
    setMessage('');
  };

  const filteredWishes = wishes.filter((w) => {
    if (filterCategory === 'All') return true;
    return w.relationship === filterCategory;
  });

  const EMOJIS = ['🥳', '🎉', '🎂', '👑', '🥂', '🚀', '💖', '✨', '🎁', '🔥'];
  const THEMES = [
    { label: 'Golden Amber', class: 'from-amber-500/20 to-orange-500/20 border-amber-500/30' },
    { label: 'Royal Blue', class: 'from-blue-500/20 to-indigo-500/20 border-blue-500/30' },
    { label: 'Rose Pink', class: 'from-pink-500/20 to-rose-500/20 border-pink-500/30' },
    { label: 'Emerald Green', class: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30' },
    { label: 'Mystic Purple', class: 'from-purple-500/20 to-violet-500/20 border-purple-500/30' },
  ];

  return (
    <div id="guestbook-section" className="scroll-mt-24 space-y-8">
      {/* Header */}
      <div className="bg-slate-900/80 rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-xl text-center">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
          Birthday Wish Wall
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
          Messages & Wishes for Khushpreet Singh 💌
        </h2>
        <p className="text-sm text-slate-400 mt-1 max-w-xl mx-auto">
          Leave a heartfelt note, a fun blessing, or a birthday memory for Khushpreet on his special day!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Post a Wish Form */}
        <div className="lg:col-span-5 bg-slate-900/80 rounded-3xl border border-slate-800 p-6 shadow-xl h-fit">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-base mb-4">
            <MessageSquare className="w-5 h-5 text-amber-400" />
            <span>Post Your Birthday Wish</span>
          </div>

          <form onSubmit={handleSubmitWish} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Your Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Jaspreet / Harpreet"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Relationship
              </label>
              <select
                value={relationship}
                onChange={(e) => setRelationship(e.target.value as Wish['relationship'])}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
              >
                <option value="Friend">Friend</option>
                <option value="Family">Family</option>
                <option value="Colleague">Colleague</option>
                <option value="Well-wisher">Well-wisher</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Your Birthday Wish *
              </label>
              <textarea
                required
                rows={3}
                placeholder="Write your birthday message for Khushpreet..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 resize-none"
              />
            </div>

            {/* Select Emoji */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Choose Emoji
              </label>
              <div className="flex flex-wrap gap-2">
                {EMOJIS.map((emoji) => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => setSelectedEmoji(emoji)}
                    className={`w-9 h-9 rounded-xl text-lg flex items-center justify-center transition-transform ${
                      selectedEmoji === emoji
                        ? 'bg-amber-500/20 border-2 border-amber-400 scale-110'
                        : 'bg-slate-950 border border-slate-800 opacity-70 hover:opacity-100'
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            {/* Card Theme Picker */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Card Color Theme
              </label>
              <div className="flex flex-wrap gap-2">
                {THEMES.map((theme) => (
                  <button
                    key={theme.label}
                    type="button"
                    onClick={() => setSelectedTheme(theme.class)}
                    className={`text-xs px-2.5 py-1 rounded-full border transition-all ${
                      selectedTheme === theme.class
                        ? 'bg-amber-500 text-slate-950 font-bold border-amber-400'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    {theme.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-slate-950 font-bold rounded-xl shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Post Wish for Khushpreet 🎉</span>
            </button>
          </form>
        </div>

        {/* Right Side: Wishes Masonry Feed */}
        <div className="lg:col-span-7 space-y-4">
          {/* Filters */}
          <div className="flex items-center justify-between gap-2 flex-wrap bg-slate-900/80 p-3 rounded-2xl border border-slate-800">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
              <Filter className="w-3.5 h-3.5 text-amber-400" />
              <span>Filter Wishes:</span>
            </div>
            <div className="flex items-center gap-1.5 flex-wrap">
              {['All', 'Family', 'Friend', 'Colleague', 'Well-wisher'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`text-xs px-3 py-1 rounded-full font-medium transition-colors ${
                    filterCategory === cat
                      ? 'bg-amber-500 text-slate-950 font-bold'
                      : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Wishes Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredWishes.map((w) => (
              <div
                key={w.id}
                className={`bg-gradient-to-br ${w.cardColor} backdrop-blur-md rounded-2xl p-4 border shadow-md flex flex-col justify-between transition-transform hover:-translate-y-0.5`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                        <span>{w.senderName}</span>
                        <span className="text-xs font-normal text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                          {w.relationship}
                        </span>
                      </h4>
                      <span className="text-[10px] text-slate-400">{w.createdAt}</span>
                    </div>
                    <span className="text-2xl">{w.emoji}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed my-2 italic">
                    "{w.message}"
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-700/40 flex items-center justify-between text-xs text-slate-400">
                  <span className="text-[10px] text-amber-300/80 flex items-center gap-1">
                    <UserCheck className="w-3 h-3" /> Verified Wish
                  </span>

                  <button
                    onClick={() => handleLikeWish(w.id)}
                    className="flex items-center gap-1 text-rose-400 hover:text-rose-300 font-bold bg-slate-900/60 px-2.5 py-1 rounded-full border border-slate-800 transition-colors"
                  >
                    <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                    <span>{w.likes}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
