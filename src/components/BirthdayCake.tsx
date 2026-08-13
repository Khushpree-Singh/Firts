import React, { useState } from 'react';
import { Sparkles, Wind, Flame, RotateCcw, Heart, Award } from 'lucide-react';
import { playCandleBlowSound, playFanfareSound } from '../utils/audio';
import confetti from 'canvas-confetti';

interface BirthdayCakeProps {
  onTriggerConfetti: () => void;
}

export const BirthdayCake: React.FC<BirthdayCakeProps> = ({ onTriggerConfetti }) => {
  const [candles, setCandles] = useState([true, true, true, true, true]); // 5 candles lit
  const [wishRevealed, setWishRevealed] = useState(false);
  const [userWishText, setUserWishText] = useState('');

  const allBlownOut = candles.every((lit) => !lit);

  const blowOutCandle = (index: number) => {
    if (!candles[index]) return;
    playCandleBlowSound();
    const updated = [...candles];
    updated[index] = false;
    setCandles(updated);

    if (updated.every((lit) => !lit)) {
      handleAllBlownOut();
    }
  };

  const blowOutAll = () => {
    playCandleBlowSound();
    setCandles([false, false, false, false, false]);
    handleAllBlownOut();
  };

  const relightCandles = () => {
    setCandles([true, true, true, true, true]);
    setWishRevealed(false);
  };

  const handleAllBlownOut = () => {
    setTimeout(() => {
      setWishRevealed(true);
      playFanfareSound();
      onTriggerConfetti();
      // Burst fireworks
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.6 },
      });
    }, 300);
  };

  return (
    <div id="cake-section" className="scroll-mt-24 relative overflow-hidden bg-slate-900/80 rounded-3xl border border-amber-500/20 p-6 sm:p-10 text-center shadow-xl">
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
          Interactive Birthday Tradition
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
          Make a Wish & Blow Out the Candles!
        </h2>
        <p className="text-sm text-slate-400 mt-1 max-w-xl mx-auto">
          Tap on each candle flame or click the button below to blow out all candles for Khushpreet Singh!
        </p>
      </div>

      {/* Virtual Cake Stage */}
      <div className="relative my-8 flex flex-col items-center justify-center min-h-[320px]">
        {/* Flames & Candles Layer */}
        <div className="flex items-end justify-center gap-4 sm:gap-6 z-10 mb-[-8px]">
          {candles.map((isLit, idx) => (
            <div
              key={idx}
              onClick={() => blowOutCandle(idx)}
              className="flex flex-col items-center cursor-pointer group"
              title={isLit ? 'Tap to blow out candle!' : 'Candle blown out'}
            >
              {/* Flame Effect */}
              {isLit ? (
                <div className="relative flex flex-col items-center animate-bounce duration-1000">
                  <div className="w-4 h-6 bg-gradient-to-t from-amber-500 via-orange-400 to-yellow-200 rounded-full blur-[1px] shadow-lg shadow-amber-500/80 group-hover:scale-125 transition-transform" />
                  <div className="w-1.5 h-2 bg-yellow-100 rounded-full -mt-4 opacity-90" />
                </div>
              ) : (
                <div className="h-6 flex items-center justify-center">
                  <span className="text-xs text-slate-500 font-mono animate-fade-out">💨</span>
                </div>
              )}

              {/* Candle Stick */}
              <div className="w-3.5 h-16 sm:h-20 bg-gradient-to-b from-amber-300 via-pink-400 to-rose-500 rounded-t-sm shadow-md border-x border-amber-200/40 relative overflow-hidden">
                {/* Diagonal stripes on candle */}
                <div className="absolute inset-0 opacity-20 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.8)_50%,transparent_75%)] bg-[length:10px_10px]" />
              </div>
            </div>
          ))}
        </div>

        {/* Cake Tier 1 (Top Tier) */}
        <div className="w-48 sm:w-64 h-16 bg-gradient-to-r from-pink-500 via-rose-400 to-pink-500 rounded-t-2xl shadow-lg border-t-4 border-rose-200/60 relative flex items-center justify-center overflow-hidden">
          {/* Frosting drips */}
          <div className="absolute top-0 inset-x-0 h-4 bg-amber-100/90 rounded-b-xl flex justify-around">
            <div className="w-4 h-5 bg-amber-100 rounded-b-full shadow" />
            <div className="w-5 h-6 bg-amber-100 rounded-b-full shadow" />
            <div className="w-4 h-4 bg-amber-100 rounded-b-full shadow" />
            <div className="w-6 h-7 bg-amber-100 rounded-b-full shadow" />
            <div className="w-4 h-5 bg-amber-100 rounded-b-full shadow" />
          </div>
          <span className="text-xs font-black text-rose-950 uppercase tracking-widest mt-2 opacity-80">
            Khushpreet • Sep 17
          </span>
        </div>

        {/* Cake Tier 2 (Bottom Tier) */}
        <div className="w-64 sm:w-80 h-20 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 rounded-t-xl shadow-xl border-t-4 border-amber-200/60 relative flex items-center justify-center overflow-hidden">
          {/* Decorative Cherries/Stars */}
          <div className="flex items-center gap-4 text-amber-100">
            <span>✨</span>
            <span className="font-extrabold text-amber-950 tracking-wide text-sm sm:text-base">
              HAPPY BIRTHDAY
            </span>
            <span>✨</span>
          </div>
        </div>

        {/* Cake Plate Stand */}
        <div className="w-80 sm:w-96 h-4 bg-gradient-to-r from-slate-400 via-slate-200 to-slate-400 rounded-full shadow-2xl border-t border-white/50" />
      </div>

      {/* Interactive Controls */}
      <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
        {!allBlownOut ? (
          <button
            onClick={blowOutAll}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-cyan-500/20 flex items-center gap-2 transition-all transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Wind className="w-5 h-5 animate-pulse" />
            <span>Blow Out All Candles 💨</span>
          </button>
        ) : (
          <button
            onClick={relightCandles}
            className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-2xl border border-slate-700 flex items-center gap-2 transition-all cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-amber-400" />
            <span>Light Candles Again 🕯️</span>
          </button>
        )}
      </div>

      {/* Wish Revealed Box */}
      {wishRevealed && (
        <div className="mt-8 p-6 bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-purple-500/20 border border-amber-400/40 rounded-2xl animate-fade-in text-left max-w-xl mx-auto shadow-2xl">
          <div className="flex items-center gap-2 text-amber-300 font-bold text-lg mb-2">
            <Award className="w-5 h-5 text-amber-400" />
            <span>Wish Granted for Khushpreet Singh! 🎉</span>
          </div>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-medium">
            "May every candle blown bring 10x blessing, boundless happiness, good health, and success into Khushpreet’s life this year!"
          </p>
          <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs text-amber-400 font-medium">
            <span>✨ Wishes granted instantly!</span>
            <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" /> Celebrated with love</span>
          </div>
        </div>
      )}
    </div>
  );
};
