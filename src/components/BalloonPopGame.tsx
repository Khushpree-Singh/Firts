import React, { useState } from 'react';
import { Sparkles, RefreshCw, Trophy, Heart } from 'lucide-react';
import { playPopSound } from '../utils/audio';

interface Balloon {
  id: number;
  color: string;
  leftPct: number;
  speedSec: number;
  quote: string;
  isPopped: boolean;
}

const BALLOON_QUOTES = [
  '🌟 100x Success & Health for Khushpreet!',
  '🎂 May all your big dreams come true!',
  '👑 Khushpreet = Absolute Legend!',
  '🎁 Endless Joy & Peace of Mind!',
  '🥂 Cheers to an incredible year ahead!',
  '⚡ High Spirits & Chardi Kala!',
  '💖 Blessings, love, and laughter!',
  '🚀 May you conquer every milestone!'
];

const COLORS = [
  'from-pink-500 to-rose-600',
  'from-purple-500 to-indigo-600',
  'from-amber-400 to-orange-500',
  'from-emerald-400 to-teal-600',
  'from-cyan-400 to-blue-600',
];

export const BalloonPopGame: React.FC = () => {
  const [poppedCount, setPoppedCount] = useState(0);
  const [unlockedMessage, setUnlockedMessage] = useState<string | null>(null);

  const generateBalloons = (): Balloon[] => {
    return Array.from({ length: 8 }).map((_, idx) => ({
      id: idx + 1,
      color: COLORS[idx % COLORS.length],
      leftPct: 10 + (idx * 11) + (Math.random() * 5),
      speedSec: 4 + Math.random() * 3,
      quote: BALLOON_QUOTES[idx % BALLOON_QUOTES.length],
      isPopped: false,
    }));
  };

  const [balloons, setBalloons] = useState<Balloon[]>(generateBalloons());

  const handlePopBalloon = (id: number, quote: string) => {
    playPopSound();
    setPoppedCount((prev) => prev + 1);
    setUnlockedMessage(quote);

    setBalloons((prev) =>
      prev.map((b) => (b.id === id ? { ...b, isPopped: true } : b))
    );
  };

  const resetGame = () => {
    setBalloons(generateBalloons());
    setUnlockedMessage(null);
  };

  return (
    <div className="bg-slate-900/80 rounded-3xl border border-slate-800 p-6 sm:p-8 shadow-xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-rose-400 font-semibold text-xs tracking-wider uppercase mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Party Game</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            Pop the Party Balloons! 🎈
          </h3>
          <p className="text-xs sm:text-sm text-slate-400">
            Click floating balloons to pop them and reveal special birthday blessings for Khushpreet!
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-slate-950 px-3.5 py-1.5 rounded-full border border-slate-800 text-xs text-amber-400 font-bold flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Popped: {poppedCount}</span>
          </div>

          <button
            onClick={resetGame}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-full border border-slate-700 transition-colors"
            title="Release New Balloons"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Floating Balloons Arena */}
      <div className="relative h-64 sm:h-80 bg-slate-950/90 rounded-2xl border border-slate-800 overflow-hidden flex items-center justify-center p-4">
        {/* Unlocked Message Popup banner */}
        {unlockedMessage && (
          <div className="absolute top-4 z-20 bg-gradient-to-r from-amber-500/90 to-rose-500/90 text-slate-950 font-black text-xs sm:text-sm px-4 py-2 rounded-full shadow-xl border border-white/40 animate-bounce flex items-center gap-2">
            <Heart className="w-4 h-4 fill-slate-950" />
            <span>{unlockedMessage}</span>
          </div>
        )}

        {/* Floating Balloon Items */}
        {balloons.map((b) => (
          <React.Fragment key={b.id}>
            {!b.isPopped ? (
              <div
                onClick={() => handlePopBalloon(b.id, b.quote)}
                style={{
                  left: `${b.leftPct}%`,
                  animationDuration: `${b.speedSec}s`,
                }}
                className="absolute bottom-[-60px] cursor-pointer group animate-float-up hover:scale-110 transition-transform"
              >
                {/* Oval Balloon Body */}
                <div
                  className={`w-12 h-16 sm:w-16 sm:h-20 rounded-full bg-gradient-to-tr ${b.color} shadow-lg shadow-rose-500/20 relative flex items-center justify-center border border-white/30`}
                >
                  <div className="w-3 h-4 bg-white/40 rounded-full absolute top-2 left-3 blur-[1px]" />
                  <span className="text-xs sm:text-sm opacity-90">🎈</span>
                </div>
                {/* String */}
                <div className="w-0.5 h-10 bg-slate-500/50 mx-auto" />
              </div>
            ) : null}
          </React.Fragment>
        ))}

        {balloons.every((b) => b.isPopped) && (
          <div className="text-center z-10 p-4">
            <span className="text-3xl mb-2 block">🎉🥳✨</span>
            <p className="text-amber-400 font-bold text-base sm:text-lg mb-1">
              All Balloons Popped!
            </p>
            <p className="text-xs text-slate-400 mb-4">
              Khushpreet Singh is showered with endless happiness and love!
            </p>
            <button
              onClick={resetGame}
              className="px-4 py-2 bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 font-bold rounded-xl text-xs shadow-md"
            >
              Release More Balloons! 🎈
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
