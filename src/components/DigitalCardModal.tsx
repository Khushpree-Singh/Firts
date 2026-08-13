import React, { useState } from 'react';
import { X, Share2, Copy, Check, Send, Sparkles, Heart } from 'lucide-react';

interface DigitalCardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DigitalCardModal: React.FC<DigitalCardModalProps> = ({ isOpen, onClose }) => {
  const [senderName, setSenderName] = useState('Your Friend');
  const [cardMessage, setCardMessage] = useState(
    'Wishing Khushpreet Singh the happiest birthday ever! May your 17th of September be filled with unending laughter, love, peace, and major milestones! 🎉🎂✨'
  );
  const [cardTheme, setCardTheme] = useState('from-slate-900 via-purple-950 to-slate-900');
  const [isCopied, setIsCopied] = useState(false);

  if (!isOpen) return null;

  const cardFullText = `🎉 BIRTHDAY GREETING FOR KHUSHPREET SINGH 🎉\n\n"${cardMessage}"\n\nWith warm wishes from: ${senderName}\nDate: September 17\nCelebration Link: ${window.location.href}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(cardFullText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleWhatsAppShare = () => {
    const encodedText = encodeURIComponent(cardFullText);
    window.open(`https://api.whatsapp.com/send?text=${encodedText}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="relative bg-slate-900 border border-amber-500/30 rounded-3xl max-w-xl w-full p-6 shadow-2xl space-y-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-slate-800 text-slate-300 hover:text-white rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
            Shareable Card Creator
          </span>
          <h3 className="text-2xl font-extrabold text-white mt-2">
            Send Digital Birthday Card 💌
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Customize and share this greeting card directly with Khushpreet Singh!
          </p>
        </div>

        {/* Card Preview Box */}
        <div
          className={`p-6 sm:p-8 rounded-2xl bg-gradient-to-br ${cardTheme} border border-amber-500/40 shadow-2xl text-center space-y-4 relative overflow-hidden`}
        >
          <div className="absolute top-3 left-3 text-2xl">✨</div>
          <div className="absolute bottom-3 right-3 text-2xl">🎂</div>

          <span className="text-xs font-bold uppercase tracking-widest text-amber-300 bg-amber-500/20 px-3 py-1 rounded-full border border-amber-400/40">
            HAPPY BIRTHDAY
          </span>

          <h4 className="text-2xl sm:text-3xl font-extrabold text-white">
            Khushpreet Singh!
          </h4>

          <p className="text-sm text-slate-200 leading-relaxed italic font-medium">
            "{cardMessage}"
          </p>

          <div className="pt-4 border-t border-white/20 flex items-center justify-between text-xs text-amber-300 font-semibold">
            <span>Date: 17 September</span>
            <span className="flex items-center gap-1">
              From: <strong className="text-white">{senderName}</strong>
            </span>
          </div>
        </div>

        {/* Customization Inputs */}
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Sender Name
            </label>
            <input
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Custom Card Message
            </label>
            <textarea
              rows={2}
              value={cardMessage}
              onChange={(e) => setCardMessage(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-amber-500 resize-none"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <button
            onClick={handleCopy}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-xs flex items-center gap-2 border border-slate-700 transition-colors cursor-pointer"
          >
            {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{isCopied ? 'Card Text Copied!' : 'Copy Card Text'}</span>
          </button>

          <button
            onClick={handleWhatsAppShare}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Share via WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
};
