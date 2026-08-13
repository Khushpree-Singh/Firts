import React, { useState } from 'react';
import { GiftBox } from '../types';
import { INITIAL_GIFTS } from '../data/initialData';
import { Gift, Ticket, Award, Sparkles, CheckCircle2, Lock } from 'lucide-react';
import { playFanfareSound } from '../utils/audio';

interface GiftUnboxingProps {
  onTriggerConfetti: () => void;
}

export const GiftUnboxing: React.FC<GiftUnboxingProps> = ({ onTriggerConfetti }) => {
  const [gifts, setGifts] = useState<GiftBox[]>(INITIAL_GIFTS);
  const [activeRevealed, setActiveRevealed] = useState<GiftBox | null>(null);

  const openGift = (id: string) => {
    const gift = gifts.find((g) => g.id === id);
    if (!gift) return;

    if (!gift.isOpened) {
      playFanfareSound();
      onTriggerConfetti();
    }

    setGifts((prev) =>
      prev.map((g) => (g.id === id ? { ...g, isOpened: true } : g))
    );
    setActiveRevealed(gift);
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Ticket':
        return <Ticket className="w-8 h-8 text-amber-300" />;
      case 'Award':
        return <Award className="w-8 h-8 text-amber-300" />;
      case 'Sparkles':
        return <Sparkles className="w-8 h-8 text-amber-300" />;
      default:
        return <Gift className="w-8 h-8 text-amber-300" />;
    }
  };

  return (
    <div className="bg-slate-900/80 rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-xl">
      <div className="text-center mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
          Surprise Gifts & Rewards
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
          Unwrap Khushpreet’s Virtual Gift Boxes! 🎁
        </h2>
        <p className="text-sm text-slate-400 mt-1 max-w-xl mx-auto">
          Tap on each wrapped gift box to unwrap special birthday vouchers, golden titles, and surprises!
        </p>
      </div>

      {/* Gift Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {gifts.map((gift) => (
          <div
            key={gift.id}
            onClick={() => openGift(gift.id)}
            className={`relative rounded-2xl p-6 border transition-all cursor-pointer transform hover:-translate-y-1 shadow-lg ${
              gift.isOpened
                ? 'bg-slate-950 border-amber-500/40 ring-1 ring-amber-500/30'
                : `bg-gradient-to-br ${gift.color} border-white/20 text-white hover:brightness-110`
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                {gift.isOpened ? renderIcon(gift.iconName) : <Lock className="w-6 h-6 text-white/80" />}
              </div>

              {gift.isOpened ? (
                <span className="text-xs bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-2.5 py-0.5 rounded-full font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Unboxed
                </span>
              ) : (
                <span className="text-xs bg-white/20 px-2.5 py-0.5 rounded-full font-semibold animate-pulse">
                  Tap to Open
                </span>
              )}
            </div>

            <h3 className="font-bold text-base sm:text-lg mb-1 text-white">
              {gift.title}
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              {gift.description}
            </p>

            {gift.isOpened ? (
              <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs font-bold text-amber-300">
                {gift.surpriseValue}
              </div>
            ) : (
              <div className="text-xs font-bold text-white/90 underline flex items-center gap-1">
                <span>Click to reveal secret prize</span>
                <Sparkles className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Active Unboxed Details Modal Banner */}
      {activeRevealed && (
        <div className="mt-8 p-6 bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-purple-500/20 border border-amber-400/40 rounded-2xl text-center max-w-xl mx-auto animate-fade-in shadow-2xl">
          <span className="text-3xl mb-2 block">🎉</span>
          <h4 className="font-black text-amber-300 text-lg sm:text-xl">
            {activeRevealed.title} Unlocked!
          </h4>
          <p className="text-sm text-slate-200 mt-2 font-medium">
            {activeRevealed.surpriseValue}
          </p>
          <p className="text-xs text-slate-400 mt-2">
            This gift has been officially awarded to Khushpreet Singh for his birthday!
          </p>
        </div>
      )}
    </div>
  );
};
