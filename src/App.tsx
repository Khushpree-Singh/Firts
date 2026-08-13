import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { BirthdayCountdown } from './components/BirthdayCountdown';
import { BirthdayCake } from './components/BirthdayCake';
import { BalloonPopGame } from './components/BalloonPopGame';
import { GiftUnboxing } from './components/GiftUnboxing';
import { GuestbookWishWall } from './components/GuestbookWishWall';
import { WishGeneratorAI } from './components/WishGeneratorAI';
import { PhotoGallery } from './components/PhotoGallery';
import { ZodiacCard } from './components/ZodiacCard';
import { DigitalCardModal } from './components/DigitalCardModal';
import { playHappyBirthdaySong, stopHappyBirthdaySong, playFanfareSound } from './utils/audio';
import { Heart, Sparkles, Cake, Gift, Music } from 'lucide-react';
import { Wish } from './types';

export default function App() {
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  // Trigger celebration confetti cannon
  const triggerConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 },
    });

    // Second wave burst
    setTimeout(() => {
      confetti({
        particleCount: 60,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
      });
      confetti({
        particleCount: 60,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
      });
    }, 250);
  };

  const handleToggleMusic = () => {
    if (isPlayingMusic) {
      stopHappyBirthdaySong();
      setIsPlayingMusic(false);
    } else {
      const started = playHappyBirthdaySong(() => {
        setIsPlayingMusic(false);
      });
      if (started) {
        setIsPlayingMusic(true);
      }
    }
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePostWishFromAI = (
    sender: string,
    message: string,
    relationship: Wish['relationship']
  ) => {
    const saved = localStorage.getItem('khushpreet_birthday_wishes');
    const existingWishes: Wish[] = saved ? JSON.parse(saved) : [];

    const newWish: Wish = {
      id: Date.now().toString(),
      senderName: sender,
      relationship,
      message,
      emoji: '🪄',
      cardColor: 'from-purple-500/20 to-violet-500/20 border-purple-500/30',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      likes: 1,
    };

    const updated = [newWish, ...existingWishes];
    localStorage.setItem('khushpreet_birthday_wishes', JSON.stringify(updated));

    // Force refresh or update event trigger if needed by dispatching storage event
    window.dispatchEvent(new Event('storage'));
  };

  // Launch welcome confetti on initial page load
  useEffect(() => {
    const timer = setTimeout(() => {
      triggerConfetti();
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950 pb-16">
      {/* Navigation Header */}
      <Header
        isPlayingMusic={isPlayingMusic}
        onToggleMusic={handleToggleMusic}
        onTriggerConfetti={triggerConfetti}
        onOpenShareModal={() => setIsShareModalOpen(true)}
      />

      {/* Main Page Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 pt-6 sm:pt-10 space-y-12">
        {/* Hero Section */}
        <HeroBanner
          onTriggerConfetti={triggerConfetti}
          onScrollToSection={scrollToSection}
        />

        {/* Live Countdown & Zodiac Row */}
        <BirthdayCountdown />

        {/* Interactive Cake & Candles */}
        <BirthdayCake onTriggerConfetti={triggerConfetti} />

        {/* Interactive Balloon Pop Game */}
        <BalloonPopGame />

        {/* Unwrap Gift Boxes */}
        <GiftUnboxing onTriggerConfetti={triggerConfetti} />

        {/* AI Birthday Toast & Speech Generator */}
        <WishGeneratorAI onPostWishToWall={handlePostWishFromAI} />

        {/* Birthday Wish Wall / Guestbook */}
        <GuestbookWishWall />

        {/* Photo Gallery & Moments */}
        <PhotoGallery />

        {/* Zodiac Profile Details */}
        <ZodiacCard />
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto mt-16 px-4 sm:px-8 text-center text-xs text-slate-500 border-t border-slate-800/80 pt-8 space-y-2">
        <div className="flex items-center justify-center gap-2 text-slate-400 font-medium text-sm">
          <span>Celebrating Khushpreet Singh</span>
          <span>•</span>
          <span className="text-amber-400 font-bold">17 September</span>
        </div>
        <p className="flex items-center justify-center gap-1">
          <span>Designed with</span>
          <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500 inline" />
          <span>for a memorable birthday celebration</span>
        </p>
      </footer>

      {/* Shareable Card Modal */}
      <DigitalCardModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
      />
    </div>
  );
}
