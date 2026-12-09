import React, { useState, useRef, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import MusicToggle from './components/MusicToggle';
import OpeningPage from './components/OpeningPage';
import BirthdayDetails from './components/BirthdayDetails';
import PhotoshootGallery from './components/PhotoshootGallery';
import CelebrationSection from './components/CelebrationSection';
import AnimalDecorations from './components/AnimalDecorations';
import { babyMusic } from './utils/audioPlayer';
import confetti from 'canvas-confetti';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isOpened, setIsOpened] = useState(false);
  const detailsRef = useRef(null);
  const topRef = useRef(null);

  useEffect(() => {
    if (isLoading) return;

    // Attempt automatic playback on load
    if (!babyMusic.userMuted) {
      babyMusic.start();
    }

    // Fallback: if browser autoplay policy suspended AudioContext, resume on first interaction
    const resumeOnGesture = () => {
      if (!babyMusic.userMuted) {
        if (!babyMusic.isPlaying) {
          babyMusic.start();
        } else {
          babyMusic.init();
        }
      }
      window.removeEventListener('pointerdown', resumeOnGesture);
      window.removeEventListener('keydown', resumeOnGesture);
    };

    window.addEventListener('pointerdown', resumeOnGesture, { once: true });
    window.addEventListener('keydown', resumeOnGesture, { once: true });

    return () => {
      window.removeEventListener('pointerdown', resumeOnGesture);
      window.removeEventListener('keydown', resumeOnGesture);
    };
  }, [isLoading]);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    // Keep playing if not manually muted by user
    if (!babyMusic.userMuted) {
      babyMusic.start();
    }

    // Trigger welcoming confetti burst
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.5 },
      colors: ['#38bdf8', '#0284c7', '#bae6fd', '#facc15', '#ffffff']
    });

    // Smooth scroll down to celebration details
    setTimeout(() => {
      if (detailsRef.current) {
        detailsRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  const scrollToTop = () => {
    if (topRef.current) {
      topRef.current.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (isLoading) {
    return <LoadingScreen onLoaded={() => setIsLoading(false)} />;
  }

  return (
    <div
      ref={topRef}
      className={`relative bg-[#f0f8ff] text-slate-800 selection:bg-baby-blue-200 ${
        isOpened ? 'min-h-screen' : 'h-screen overflow-hidden'
      }`}
    >
      {/* Background Floating Subtle Decorations */}
      <AnimalDecorations />

      {/* Floating Baby Lullaby Music Box Controller */}
      <MusicToggle />

      {/* 1. Opening Full-Screen Invitation Hero Screen (Boss Baby Theme) */}
      <OpeningPage onOpen={handleOpenInvitation} />

      {/* 2. Interactive Invitation Experience (Revealed only after clicking Open Your Invitation) */}
      {isOpened && (
        <div ref={detailsRef} className="relative z-20">
          {/* 2. Birthday Details & Countdown Section */}
          <BirthdayDetails />

          {/* 3. Baby Milestone Photoshoot Gallery */}
          <PhotoshootGallery />

          {/* 4. Celebration Section */}
          <CelebrationSection />
        </div>
      )}
    </div>
  );
}
