import React, { useState } from 'react';
import { WishTone } from '../types';
import { Sparkles, Copy, Check, Wand2, MessageSquarePlus, Share2 } from 'lucide-react';

interface WishGeneratorAIProps {
  onPostWishToWall: (sender: string, msg: string, rel: 'Friend' | 'Family' | 'Colleague' | 'Well-wisher') => void;
}

export const WishGeneratorAI: React.FC<WishGeneratorAIProps> = ({ onPostWishToWall }) => {
  const [tone, setTone] = useState<WishTone>('Warm & Heartfelt');
  const [senderName, setSenderName] = useState('');
  const [relationship, setRelationship] = useState<'Friend' | 'Family' | 'Colleague' | 'Well-wisher'>('Friend');
  const [generatedWish, setGeneratedWish] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [postedSuccess, setPostedSuccess] = useState(false);

  const TONES: WishTone[] = [
    'Warm & Heartfelt',
    'Fun & Hilarious',
    'Punjabi & Desi Swag',
    'Motivational & Heroic',
    'Poetic Rhyme',
  ];

  const generateWishAI = async () => {
    setIsLoading(true);
    setPostedSuccess(false);
    try {
      const response = await fetch('/api/generate-wish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tone,
          senderName: senderName || 'A Close Friend',
          relationship,
          customizedFor: 'Khushpreet Singh',
        }),
      });

      const data = await response.json();
      if (data.wish) {
        setGeneratedWish(data.wish);
      } else {
        setGeneratedWish(`Happy Birthday Khushpreet Singh! Wishing you endless happiness, good health, and major victories this year! 🎉🎂`);
      }
    } catch (e) {
      console.error(e);
      setGeneratedWish(`Happy Birthday Khushpreet Singh! Wishing you a fantastic September 17th celebration filled with love, laughter, and success! 🎂✨`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (!generatedWish) return;
    navigator.clipboard.writeText(generatedWish);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handlePostToWall = () => {
    if (!generatedWish) return;
    onPostWishToWall(
      senderName || 'AI Toast Generator',
      generatedWish,
      relationship
    );
    setPostedSuccess(true);
    setTimeout(() => setPostedSuccess(false), 3000);
  };

  return (
    <div id="ai-wish-section" className="scroll-mt-24 bg-slate-900/80 rounded-3xl border border-purple-500/30 p-6 sm:p-8 shadow-xl">
      <div className="flex items-center gap-2 text-purple-400 font-bold text-xs tracking-wider uppercase mb-1">
        <Sparkles className="w-4 h-4 text-purple-400" />
        <span>Gemini AI Speech Assistant</span>
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Generate Custom AI Birthday Toast 🪄
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Create unique, tailored birthday speeches, Punjabi toasts, or heartfelt poems for Khushpreet Singh!
          </p>
        </div>

        <button
          onClick={generateWishAI}
          disabled={isLoading}
          className="px-5 py-2.5 bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-purple-500/20 flex items-center gap-2 text-sm transition-all cursor-pointer disabled:opacity-50"
        >
          <Wand2 className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          <span>{isLoading ? 'Crafting Toast...' : 'Generate AI Wish'}</span>
        </button>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Choose Tone / Style
          </label>
          <select
            value={tone}
            onChange={(e) => setTone(e.target.value as WishTone)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
          >
            {TONES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Your Name (Optional)
          </label>
          <input
            type="text"
            placeholder="e.g. Jaspreet"
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">
            Relationship
          </label>
          <select
            value={relationship}
            onChange={(e) => setRelationship(e.target.value as any)}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-purple-500"
          >
            <option value="Friend">Friend</option>
            <option value="Family">Family</option>
            <option value="Colleague">Colleague</option>
            <option value="Well-wisher">Well-wisher</option>
          </select>
        </div>
      </div>

      {/* Output Result Box */}
      <div className="relative bg-slate-950/90 rounded-2xl border border-purple-500/20 p-5 min-h-[120px] flex flex-col justify-between">
        {generatedWish ? (
          <div>
            <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block mb-2">
              Generated {tone} Toast for Khushpreet Singh:
            </span>
            <p className="text-sm sm:text-base text-slate-100 font-medium whitespace-pre-line leading-relaxed italic">
              "{generatedWish}"
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-6 text-slate-500 text-sm">
            <Wand2 className="w-8 h-8 text-purple-500/40 mb-2" />
            <span>Select a style above and click "Generate AI Wish" to create a custom toast!</span>
          </div>
        )}

        {generatedWish && (
          <div className="mt-4 pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition-colors"
              >
                {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{isCopied ? 'Copied!' : 'Copy Toast'}</span>
              </button>

              <button
                onClick={handlePostToWall}
                className="px-3.5 py-1.5 bg-purple-600/30 hover:bg-purple-600/50 text-purple-200 border border-purple-500/40 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <MessageSquarePlus className="w-3.5 h-3.5 text-purple-300" />
                <span>Post to Wish Wall</span>
              </button>
            </div>

            {postedSuccess && (
              <span className="text-xs text-emerald-400 font-bold animate-pulse">
                ✓ Added to Wish Wall!
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
