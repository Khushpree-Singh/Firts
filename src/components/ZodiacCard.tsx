import React from 'react';
import { KHUSHPREET_ZODIAC } from '../data/initialData';
import { Star, Compass, Sparkles, Shield, Zap, Flame } from 'lucide-react';

export const ZodiacCard: React.FC = () => {
  return (
    <div className="bg-slate-900/80 rounded-3xl border border-amber-500/20 p-6 sm:p-8 shadow-xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
            Astrological Birthday Profile
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            September 17 • Virgo Zodiac ♍
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Cosmic insights, traits, and birthday facts for Khushpreet Singh!
          </p>
        </div>

        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center text-white text-2xl shadow-lg">
          ♍
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Core Attributes */}
        <div className="bg-slate-950/80 rounded-2xl border border-slate-800 p-5 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
            <Compass className="w-4 h-4 text-amber-400" />
            <span>Zodiac Specs</span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex justify-between border-b border-slate-800/80 pb-1.5">
              <span className="text-slate-400">Sign:</span>
              <span className="font-bold text-white">{KHUSHPREET_ZODIAC.sign}</span>
            </div>
            <div className="flex justify-between border-b border-slate-800/80 pb-1.5">
              <span className="text-slate-400">Element:</span>
              <span className="font-bold text-amber-300">{KHUSHPREET_ZODIAC.element}</span>
            </div>
            <div className="flex justify-between border-b border-slate-800/80 pb-1.5">
              <span className="text-slate-400">Ruling Planet:</span>
              <span className="font-bold text-purple-300">{KHUSHPREET_ZODIAC.ruler}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Lucky Number:</span>
              <span className="font-bold text-emerald-400">{KHUSHPREET_ZODIAC.luckyNumber}</span>
            </div>
          </div>
        </div>

        {/* Personality Strengths */}
        <div className="bg-slate-950/80 rounded-2xl border border-slate-800 p-5 space-y-3">
          <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
            <Shield className="w-4 h-4 text-rose-400" />
            <span>Key Superpowers</span>
          </div>

          <ul className="space-y-2 text-xs text-slate-300">
            {KHUSHPREET_ZODIAC.traits.map((trait, i) => (
              <li key={i} className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{trait}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Birthday Fact Highlight */}
        <div className="bg-gradient-to-br from-purple-900/40 to-slate-950 rounded-2xl border border-purple-500/30 p-5 space-y-3">
          <div className="flex items-center gap-2 text-purple-300 font-bold text-sm">
            <Zap className="w-4 h-4 text-purple-400" />
            <span>September 17 Secret</span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed italic">
            "{KHUSHPREET_ZODIAC.birthdayFact}"
          </p>

          <span className="inline-block text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20 mt-2">
            ✨ Born to lead & inspire
          </span>
        </div>
      </div>
    </div>
  );
};
