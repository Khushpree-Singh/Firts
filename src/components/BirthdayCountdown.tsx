import React, { useState, useEffect } from 'react';
import { Clock, Calendar, Sparkles, Star, Flame } from 'lucide-react';
import { KHUSHPREET_ZODIAC } from '../data/initialData';

export const BirthdayCountdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isToday: false,
  });

  useEffect(() => {
    const calculateCountdown = () => {
      const now = new Date();
      const currentYear = now.getFullYear();
      let nextBirthday = new Date(currentYear, 8, 17); // Month 8 is September (0-indexed)

      // If Sep 17 has already passed this year, set for next year
      if (now.getTime() > nextBirthday.getTime() + 86400000) {
        nextBirthday = new Date(currentYear + 1, 8, 17);
      }

      const diff = nextBirthday.getTime() - now.getTime();

      // Check if today is September 17
      const isToday = now.getMonth() === 8 && now.getDate() === 17;

      if (isToday) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isToday: true });
        return;
      }

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isToday: true });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds, isToday: false });
    };

    calculateCountdown();
    const interval = setInterval(calculateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slate-900/80 rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
      {/* Left Column: Countdown Clock */}
      <div className="lg:col-span-7">
        <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs tracking-wider uppercase mb-2">
          <Clock className="w-4 h-4" />
          <span>Celebration Timer • September 17</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
          {timeLeft.isToday ? "It's Khushpreet's Birthday Today! 🎉" : "Countdown to Sep 17 Celebration"}
        </h3>
        <p className="text-sm text-slate-400 mb-6">
          {timeLeft.isToday
            ? "Today is the big day! Send your warmest wishes, blow out candles, and celebrate!"
            : "Counting down every second to Khushpreet Singh's special birthday milestone!"}
        </p>

        {timeLeft.isToday ? (
          <div className="p-6 bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-purple-500/20 border border-amber-400/50 rounded-2xl flex items-center gap-4 text-amber-300 font-bold text-xl animate-pulse">
            <Flame className="w-8 h-8 text-amber-400 fill-amber-400" />
            <span>HAPPY BIRTHDAY KHUSHPREET SINGH! 🎂🥳</span>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3 sm:p-4 text-center shadow-inner">
              <span className="block text-2xl sm:text-4xl font-black text-amber-400 tracking-tight">
                {String(timeLeft.days).padStart(2, '0')}
              </span>
              <span className="text-[10px] sm:text-xs font-medium text-slate-400 uppercase tracking-wider mt-1 block">
                Days
              </span>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3 sm:p-4 text-center shadow-inner">
              <span className="block text-2xl sm:text-4xl font-black text-rose-400 tracking-tight">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-[10px] sm:text-xs font-medium text-slate-400 uppercase tracking-wider mt-1 block">
                Hours
              </span>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3 sm:p-4 text-center shadow-inner">
              <span className="block text-2xl sm:text-4xl font-black text-purple-400 tracking-tight">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-[10px] sm:text-xs font-medium text-slate-400 uppercase tracking-wider mt-1 block">
                Minutes
              </span>
            </div>

            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3 sm:p-4 text-center shadow-inner">
              <span className="block text-2xl sm:text-4xl font-black text-emerald-400 tracking-tight">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="text-[10px] sm:text-xs font-medium text-slate-400 uppercase tracking-wider mt-1 block">
                Seconds
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Right Column: Zodiac Card Brief */}
      <div className="lg:col-span-5 bg-slate-950/60 rounded-2xl border border-amber-500/20 p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>Zodiac Profile: {KHUSHPREET_ZODIAC.sign} ♍</span>
          </div>
          <span className="text-xs text-slate-400 font-mono">17 Sep</span>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed mb-4">
          {KHUSHPREET_ZODIAC.birthdayFact}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {KHUSHPREET_ZODIAC.traits.map((trait, idx) => (
            <span
              key={idx}
              className="text-[11px] bg-slate-800 text-slate-300 border border-slate-700/80 px-2.5 py-1 rounded-full font-medium"
            >
              • {trait}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
