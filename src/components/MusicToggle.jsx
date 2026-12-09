import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { babyMusic } from '../utils/audioPlayer';

export default function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(babyMusic.isPlaying);

  useEffect(() => {
    setIsPlaying(babyMusic.isPlaying);
    return babyMusic.subscribe(setIsPlaying);
  }, []);

  const handleToggle = () => {
    babyMusic.toggle();
  };

  return (
    <div className="fixed top-4 right-4 z-40">
      <button
        onClick={handleToggle}
        aria-label="Toggle Baby Music Box"
        className="group relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/90 backdrop-blur-md border border-baby-blue-200 text-baby-blue-700 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
      >
        {isPlaying ? (
          <>
            <div className="relative">
              <Volume2 className="w-4 h-4 text-baby-blue-600 animate-pulse" />
              <span className="absolute -top-1 -right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-baby-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-baby-blue-500"></span>
              </span>
            </div>
            <span className="text-xs font-semibold font-poppins text-baby-blue-800">
              Lullaby On
            </span>
            <Music className="w-3.5 h-3.5 text-baby-blue-500 animate-bounce" />
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-medium font-poppins text-slate-600">
              Music Box
            </span>
          </>
        )}
      </button>
    </div>
  );
}
