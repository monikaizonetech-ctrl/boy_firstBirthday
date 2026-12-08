import React from 'react';

export default function AnimalDecorations() {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Subtle floating star sparkles in background */}
      <div className="absolute top-[20%] left-4 w-12 h-12 opacity-30 animate-float-slow">
        <img src="/assets/star_particles.png" alt="Star" className="w-full h-full object-contain" />
      </div>

      <div className="absolute top-[45%] right-6 w-14 h-14 opacity-35 animate-float">
        <img src="/assets/star_particles.png" alt="Star" className="w-full h-full object-contain" />
      </div>

      <div className="absolute top-[70%] left-6 w-12 h-12 opacity-30 animate-float-slow">
        <img src="/assets/star_particles.png" alt="Star" className="w-full h-full object-contain" />
      </div>
    </div>
  );
}
