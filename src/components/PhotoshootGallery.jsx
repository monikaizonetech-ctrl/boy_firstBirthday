import React, { useState } from 'react';
import { Camera, Heart, Sparkles, ZoomIn } from 'lucide-react';
import { invitationData } from '../data/invitationData';
import PhotoLightbox from './PhotoLightbox';
import ScrollReveal from './ScrollReveal';

export default function PhotoshootGallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const rotations = [
    '-rotate-2 hover:rotate-0',
    'rotate-2 hover:rotate-0',
    '-rotate-1 hover:rotate-0',
    'rotate-3 hover:rotate-0',
    '-rotate-2 hover:rotate-0',
    'rotate-1 hover:rotate-0',
    '-rotate-3 hover:rotate-0',
    'rotate-2 hover:rotate-0',
  ];

  const bowOffsets = [
    '-top-8 sm:-top-9 lg:-top-9',
    '-top-8 sm:-top-9 lg:-top-9',
    '-top-8 sm:-top-9 lg:-top-10',
    '-top-8 sm:-top-9 lg:-top-8',
  ];

  const cardOffsets = ['lg:mt-3', '', '', 'lg:mt-3'];

  return (
    <section id="gallery" className="relative py-16 overflow-x-clip">
      {/* Mobile Background Image (< md) spreading smoothly from section 2 */}
      <div
        className="md:hidden absolute -top-32 inset-x-0 bottom-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{
          backgroundImage: "url('/assets/third_page_mobile.jpg')",
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 140px, black calc(100% - 140px), transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 140px, black calc(100% - 140px), transparent 100%)',
        }}
      />

      {/* Desktop / Tablet Background Image (>= md) spreading smoothly from section 2 */}
      <div
        className="hidden md:block absolute -top-32 inset-x-0 bottom-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{
          backgroundImage: "url('/assets/third_page_desk.png')",
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 140px, black calc(100% - 140px), transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 140px, black calc(100% - 140px), transparent 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <ScrollReveal delay={60}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 border border-amber-300 text-[#0f2b5b] text-xs font-semibold uppercase tracking-wider mb-2 shadow-sm">
              <Camera className="w-3.5 h-3.5 text-[#0284c7]" />
              <span>Milestone Photo Album</span>
              <Heart className="w-3.5 h-3.5 text-amber-500 fill-amber-300" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={160}>
            <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-[#0f2b5b] tracking-tight drop-shadow-sm">
              Little Moments, Big Memories
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={260}>
            <p className="font-poppins text-xs sm:text-base text-[#1e3a5f] font-medium mt-2 max-w-md">
              {invitationData.subtitle} Click any photo to see it larger.
            </p>
          </ScrollReveal>
        </div>

        {/* Polaroid Photo Grid (2 rows, each with hanging string lights) */}
        <div className="space-y-12 sm:space-y-14">
          {[
            { items: invitationData.gallery.slice(0, 4), offset: 0 },
            { items: invitationData.gallery.slice(4, 8), offset: 4 },
          ].map((row, rowIndex) => (
            <div key={rowIndex} className="relative pt-5 sm:pt-6">
              {/* Hanging Fairy String Lights (Desktop 4-col row) */}
              <div className="hidden lg:block pointer-events-none select-none absolute -top-2 sm:-top-3 inset-x-0 h-14 sm:h-20 z-20 animate-rope-loop">
                <img
                  src="/assets/light_set.png"
                  alt=""
                  aria-hidden="true"
                  className="absolute top-0 right-[103.5%] w-[108%] max-w-none h-full object-cover object-center drop-shadow-md scale-x-[-1]"
                />
                <img
                  src="/assets/light_set.png"
                  alt=""
                  aria-hidden="true"
                  className="absolute top-0 left-1/2 -translate-x-1/2 w-[108%] max-w-none h-full object-cover object-center drop-shadow-md"
                />
                <img
                  src="/assets/light_set.png"
                  alt=""
                  aria-hidden="true"
                  className="absolute top-0 left-[103.5%] w-[108%] max-w-none h-full object-cover object-center drop-shadow-md scale-x-[-1]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-14 sm:gap-12 lg:gap-8">
                {row.items.map((photo, idx) => {
                  const index = row.offset + idx;
                  const bowOffsets = [
                    '-top-8 sm:-top-9 lg:-top-9',
                    '-top-8 sm:-top-9 lg:-top-9',
                    '-top-8 sm:-top-9 lg:-top-10',
                    '-top-8 sm:-top-9 lg:-top-8',
                  ];

                  const cardOffsets = ['lg:mt-3', '', '', 'lg:mt-3'];

                  return (
                    <div
                      key={photo.id}
                      onClick={() => setLightboxIndex(index)}
                      className={`group relative bg-transparent p-0 cursor-pointer transition-all duration-300 transform ${rotations[index % rotations.length]} ${cardOffsets[idx]} hover:scale-105 hover:z-20`}
                    >
                      {/* Per-Card Hanging Fairy String Lights (Mobile & Tablet only) */}
                      <div className="lg:hidden pointer-events-none select-none absolute -top-9 sm:-top-10 -inset-x-6 h-14 z-20 animate-rope-loop">
                        <img
                          src="/assets/light_set.png"
                          alt=""
                          aria-hidden="true"
                          className="w-full h-full object-cover object-center drop-shadow-md"
                        />
                      </div>
                      <div className={rowIndex === 0 ? 'animate-swing-right' : 'animate-swing-left'}>
                        {/* Gold Hook & Satin Bow attaching card to the hanging light rope */}
                        <img
                          src="/assets/satin_bow.png"
                          alt=""
                          aria-hidden="true"
                          className={`pointer-events-none select-none absolute ${bowOffsets[idx]} left-1/2 -translate-x-1/2 w-16 sm:w-20 h-auto z-30 drop-shadow-md`}
                        />

                        {/* Framed Polaroid Photo Window */}
                          <div
                            className="relative w-full aspect-[832/940] rounded-[2rem] overflow-hidden bg-no-repeat bg-center drop-shadow-lg"
                            style={{
                              backgroundImage: "url('/assets/gallery_frame.jpg')",
                              backgroundSize: '100% 100%',
                            }}
                          >
                            <div className="absolute top-[9%] left-[7.5%] right-[7.5%] bottom-[23%] rounded-xl overflow-hidden">
                              <img
                                src={photo.image}
                                alt={photo.title}
                                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                                loading="lazy"
                              />

                              {/* Hover overlay hint */}
                              <div className="absolute inset-0 bg-baby-blue-900/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="p-2.5 rounded-full bg-white/90 text-baby-blue-700 shadow-md transform scale-75 group-hover:scale-100 transition-transform">
                                  <ZoomIn className="w-5 h-5" />
                                </span>
                              </div>
                            </div>

                            {/* Title & Age Badge inside bottom of card */}
                            <div className="absolute bottom-[5.5%] left-[9%] right-[9%] flex flex-col items-center text-center pointer-events-none">
                              <h3 className="font-playfair font-bold text-sm sm:text-base text-slate-800 line-clamp-1">
                                {photo.title}
                              </h3>
                              <span className="mt-1 inline-block px-3.5 py-0.5 rounded-full bg-[#0f2b5b] text-white font-poppins text-[10px] font-semibold tracking-wider uppercase shadow-sm">
                                {photo.age}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      );
                })}
            </div>
            </div>
          ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <PhotoLightbox
          photos={invitationData.gallery}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() =>
            setLightboxIndex((prev) =>
              prev === 0 ? invitationData.gallery.length - 1 : prev - 1
            )
          }
          onNext={() =>
            setLightboxIndex((prev) =>
              prev === invitationData.gallery.length - 1 ? 0 : prev + 1
            )
          }
        />
      )}
    </div>
    </section >
  );
}
