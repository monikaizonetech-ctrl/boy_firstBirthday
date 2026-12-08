import React, { useState } from 'react';
import { Heart, Sparkles, ArrowUp } from 'lucide-react';
import confetti from 'canvas-confetti';
import { invitationData } from '../data/invitationData';

export default function WelcomeFinalPage({ onScrollToTop }) {
  const [clicked, setClicked] = useState(false);

  const handleLoveClick = () => {
    setClicked(true);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.8 },
      colors: ['#38bdf8', '#0284c7', '#bae6fd', '#facc15', '#f43f5e']
    });

    setTimeout(() => setClicked(false), 3000);
  };

  return (
    <footer className="relative pt-16 pb-4 px-4 sm:px-6 overflow-hidden">
      {/* Decorative Rainbow in background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 sm:w-96 opacity-40 pointer-events-none">
        <img
          src="/assets/rainbow_toy.png"
          alt="Rainbow"
          className="w-full object-contain"
        />
      </div>

      {/* Floating Clouds */}
      <div className="absolute top-6 left-8 w-24 sm:w-36 opacity-60 pointer-events-none animate-float">
        <img
          src="/assets/cloud_decoration.png"
          alt="Cloud"
          className="w-full object-contain"
        />
      </div>
      <div className="absolute top-12 right-8 w-24 sm:w-36 opacity-60 pointer-events-none animate-float-slow">
        <img
          src="/assets/cloud_decoration.png"
          alt="Cloud"
          className="w-full object-contain"
        />
      </div>

      <div className="relative max-w-5xl mx-auto flex flex-col items-center text-center">
        {/* Baby Bear holding balloons */}
        <div className="relative mb-6">
          <div className="relative w-36 h-44 sm:w-44 sm:h-52 animate-float">
            <img
              src="/assets/baby_bear.png"
              alt="Baby Bear with Balloons"
              className="w-full h-full object-contain drop-shadow-lg"
            />
          </div>
          {/* Balloon accent hovering above bear */}
          <div className="absolute -top-10 -right-6 w-16 h-20 pointer-events-none animate-float-slow">
            <img
              src="/assets/balloon_cluster_blue.png"
              alt="Balloon"
              className="w-full h-full object-contain drop-shadow"
            />
          </div>
        </div>

        {/* Heading */}
        <h2 className="font-playfair text-2xl sm:text-4xl md:text-5xl font-bold text-slate-800 tracking-tight leading-tight">
          Thank You For Being Part of Our Little Story!
        </h2>

        {/* Subtitle */}
        <p className="font-poppins text-xs sm:text-base text-slate-700 mt-3 max-w-lg leading-relaxed">
          Your love, blessings, and presence make our little prince’s special day even more magical.
        </p>

        {/* Parents' Sign-off */}
        <div className="mt-4 flex items-center gap-2">
          <span className="font-script text-xl sm:text-2xl text-baby-blue-800">
            With warmest love from,
          </span>
          <span className="font-poppins font-semibold text-xs sm:text-sm text-slate-800">
            {invitationData.parents}
          </span>
        </div>

        {/* Final Button: WITH LOVE, OUR BABY BOSS 💙 */}
        <div className="mt-8 flex flex-col items-center">
          <button
            onClick={handleLoveClick}
            className={`group px-8 py-4 rounded-full bg-gradient-to-r from-baby-blue-500 via-baby-blue-600 to-baby-blue-700 text-white font-poppins font-bold text-sm sm:text-base tracking-wider btn-stitched flex items-center justify-center gap-2.5 shadow-xl transition-all ${clicked ? 'scale-110 ring-4 ring-baby-blue-300' : 'hover:scale-105'
              }`}
          >
            <Sparkles className="w-5 h-5 text-amber-200 group-hover:rotate-45 transition-transform" />
            <span>WITH LOVE, OUR BABY BOSS 💙</span>
            <Heart className="w-5 h-5 fill-white text-white group-hover:scale-125 transition-transform" />
          </button>

          {/* Back to top button */}
          <button
            onClick={onScrollToTop}
            className="mt-6 flex items-center gap-1.5 text-xs font-poppins font-semibold text-baby-blue-700 hover:text-baby-blue-900 transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to Invitation Top</span>
          </button>
        </div>

        {/* Candy vertical stripes ribbon at very bottom */}
        <div className="mt-12 w-full h-8 candy-stripes rounded-full border border-baby-blue-300 shadow-sm" />
      </div>
    </footer>
  );
}
