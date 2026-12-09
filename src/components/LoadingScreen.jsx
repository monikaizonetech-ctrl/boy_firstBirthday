import React, { useState, useEffect } from 'react';
import { Sparkles, Heart } from 'lucide-react';

export default function LoadingScreen({ onLoaded }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onLoaded, 120);
          return 100;
        }
        return Math.min(100, prev + 34);
      });
    }, 35);

    return () => clearInterval(timer);
  }, [onLoaded]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#e0f2fe] via-[#f0f8ff] to-[#ffffff] px-4">
      {/* Decorative floating clouds */}
      <div className="relative flex flex-col items-center">
        {/* Animated Baby Pacifier / Teddy icon */}
        <div className="relative mb-6">
          <div className="absolute -inset-4 rounded-full bg-baby-blue-200/50 blur-xl animate-pulse" />
          <img
            src="/assets/baby_pacifier.png"
            alt="Loading..."
            className="w-24 h-24 object-contain animate-bounce drop-shadow-lg"
          />
        </div>

        {/* Title */}
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-baby-blue-500 animate-spin" />
          <h2 className="font-playfair text-2xl md:text-3xl font-bold text-baby-blue-700 tracking-wide">
            Our Little Prince
          </h2>
          <Heart className="w-5 h-5 text-baby-blue-400 fill-baby-blue-300 animate-pulse" />
        </div>

        <p className="font-poppins text-xs md:text-sm text-baby-blue-600/80 mb-6 font-medium">
          Preparing your dreamy invitation...
        </p>

        {/* Progress Bar */}
        <div className="w-56 md:w-64 h-3 bg-baby-blue-100 rounded-full overflow-hidden p-0.5 border border-baby-blue-200 shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-baby-blue-400 via-baby-blue-500 to-baby-blue-600 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="mt-2 text-xs font-semibold text-baby-blue-500 font-poppins">
          {progress}%
        </span>
      </div>
    </div>
  );
}
