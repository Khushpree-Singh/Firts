import React from 'react';
import { Sparkles, Heart, Gift, PartyPopper, Calendar, Star } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroBannerProps {
  onTriggerConfetti: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  onTriggerConfetti,
  onScrollToSection,
}) => {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-slate-900/90 border border-amber-500/30 p-6 sm:p-12 text-center shadow-2xl">
      {/* Background Decorative Radial Glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-rose-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Sparkles & Badges */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-purple-500/20 border border-amber-400/40 text-amber-300 text-xs sm:text-sm font-semibold mb-6 shadow-inner"
      >
        <PartyPopper className="w-4 h-4 text-amber-400 animate-bounce" />
        <span>Official Birthday Celebration • September 17</span>
        <Sparkles className="w-4 h-4 text-amber-400" />
      </motion.div>

      {/* Main Name Heading */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.1 }}
      >
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-4 leading-tight">
          Happy Birthday, <br className="sm:hidden" />
          <span className="bg-gradient-to-r from-amber-300 via-rose-400 to-amber-200 bg-clip-text text-transparent">
            Khushpreet Singh!
          </span>
        </h1>
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 font-medium mb-8 leading-relaxed">
          Celebrating a truly extraordinary person! Wishing you a year packed with unbounded happiness, prosperous milestones, great memories, and endless joy! 🎉🎂✨
        </p>
      </motion.div>

      {/* Quick Interactive Badges */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mb-8 text-xs sm:text-sm text-slate-300">
        <div className="flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-700/60 shadow-sm">
          <Calendar className="w-4 h-4 text-amber-400" />
          <span>Date of Birth: <strong className="text-white">17 September</strong></span>
        </div>
        <div className="flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-700/60 shadow-sm">
          <Star className="w-4 h-4 text-purple-400" />
          <span>Zodiac Sign: <strong className="text-white">Virgo ♍</strong></span>
        </div>
        <div className="flex items-center gap-2 bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-700/60 shadow-sm">
          <Heart className="w-4 h-4 text-rose-400" />
          <span>Vibe: <strong className="text-white">Pure Joy & Positive Energy</strong></span>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={() => {
            onTriggerConfetti();
            onScrollToSection('cake-section');
          }}
          className="px-6 py-3.5 bg-gradient-to-r from-amber-500 via-rose-500 to-amber-600 hover:from-amber-600 hover:to-rose-600 text-slate-950 font-bold rounded-2xl shadow-xl shadow-amber-500/25 flex items-center gap-2.5 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          <PartyPopper className="w-5 h-5" />
          <span>Blow Out Candles 🎂</span>
        </button>

        <button
          onClick={() => onScrollToSection('guestbook-section')}
          className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold rounded-2xl border border-slate-700 flex items-center gap-2 transition-all shadow-lg cursor-pointer"
        >
          <Gift className="w-5 h-5 text-amber-400" />
          <span>Leave a Birthday Wish</span>
        </button>

        <button
          onClick={() => onScrollToSection('ai-wish-section')}
          className="px-6 py-3.5 bg-purple-900/40 hover:bg-purple-900/60 text-purple-200 font-semibold rounded-2xl border border-purple-500/40 flex items-center gap-2 transition-all shadow-lg cursor-pointer"
        >
          <Sparkles className="w-5 h-5 text-purple-400" />
          <span>AI Speech Generator</span>
        </button>
      </div>
    </div>
  );
};
