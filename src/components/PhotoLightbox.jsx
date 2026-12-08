import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Heart } from 'lucide-react';

export default function PhotoLightbox({ photos, currentIndex, onClose, onPrev, onNext }) {
  const currentPhoto = photos[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext]);

  if (!currentPhoto) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md transition-opacity">
      {/* Close button */}
      <button
        onClick={onClose}
        aria-label="Close Lightbox"
        className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-white/90 text-slate-700 hover:bg-white hover:text-baby-blue-600 shadow-lg transition-transform hover:scale-110"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev button */}
      <button
        onClick={onPrev}
        aria-label="Previous Photo"
        className="absolute left-2 sm:left-6 z-50 p-2 sm:p-3 rounded-full bg-white/90 text-slate-700 hover:bg-white hover:text-baby-blue-600 shadow-lg transition-transform hover:scale-110"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next button */}
      <button
        onClick={onNext}
        aria-label="Next Photo"
        className="absolute right-2 sm:right-6 z-50 p-2 sm:p-3 rounded-full bg-white/90 text-slate-700 hover:bg-white hover:text-baby-blue-600 shadow-lg transition-transform hover:scale-110"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Lightbox Polaroid Card */}
      <div className="relative max-w-lg w-full bg-transparent p-0 animate-in fade-in zoom-in-95 duration-200">
        {/* Top Note (Light Sandal Background) */}
        <div className="mb-3 text-center bg-[#fdf3e1] border border-amber-200/80 rounded-2xl px-4 py-3 shadow-lg">
          <div className="flex items-center justify-center gap-2">
            <h3 className="font-playfair font-bold text-xl sm:text-2xl text-slate-800">
              {currentPhoto.title}
            </h3>
            <Heart className="w-4 h-4 text-baby-blue-500 fill-baby-blue-300" />
          </div>
          <p className="font-poppins text-xs font-semibold text-baby-blue-600 uppercase tracking-widest mt-1">
            {currentPhoto.age}
          </p>
          <p className="font-poppins text-xs sm:text-sm text-slate-600 mt-1.5 px-2 italic">
            "{currentPhoto.caption}"
          </p>
          <div className="mt-2 text-[11px] font-medium text-slate-500 font-poppins">
            Photo {currentIndex + 1} of {photos.length}
          </div>
        </div>

        <div
          className="relative w-full aspect-[832/940] rounded-[2rem] overflow-hidden bg-no-repeat bg-center shadow-2xl"
          style={{
            backgroundImage: "url('/assets/gallery_frame.jpg')",
            backgroundSize: '100% 100%',
          }}
        >
          <div className="absolute top-[10%] left-[7.5%] right-[7.5%] bottom-[16%] rounded-2xl overflow-hidden">
            <img
              src={currentPhoto.image}
              alt={currentPhoto.title}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
