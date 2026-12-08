import React from 'react';
import { Sparkles, Heart, ChevronDown } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function OpeningPage({ onOpen }) {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#e8f5ff] select-none px-4 py-6">
      {/* Mobile Background Image (< md) */}
      <div
        className="md:hidden absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{
          backgroundImage: "url('/assets/baby_background_mobile.png')",
          maskImage: 'linear-gradient(to bottom, black 0%, black calc(100% - 28px), transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black calc(100% - 28px), transparent 100%)',
        }}
      />

      {/* Desktop / Tablet Background Image (>= md) */}
      <div
        className="hidden md:block absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{
          backgroundImage: "url('/assets/baby_background_texture.png')",
          maskImage: 'linear-gradient(to bottom, black 0%, black calc(100% - 28px), transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black calc(100% - 28px), transparent 100%)',
        }}
      />

      {/* Top-Left Animated Baby Bottle */}
      <div className="absolute top-3 left-2 sm:top-4 sm:left-8 lg:left-14 w-16 h-24 sm:w-36 sm:h-48 lg:w-48 lg:h-64 pointer-events-none animate-float z-10">
        <img
          src="/assets/baby_bottle.png"
          alt="Baby Milk Bottle"
          className="w-full h-full object-contain drop-shadow-lg scale-x-[-1]"
        />
      </div>

      {/* Top-Right Animated Baby Pacifier */}
      <div className="absolute top-14 right-2 sm:right-8 lg:right-14 w-16 h-16 sm:w-36 sm:h-36 lg:w-48 lg:h-48 pointer-events-none animate-float-slow z-10">
        <img
          src="/assets/baby_pacifier.png"
          alt="Baby Pacifier"
          className="w-full h-full object-contain drop-shadow-lg"
        />
      </div>

      {/* Top Floating Hot Air Balloon with Teddy Bear (Continuous End-to-End Loop in Mobile & Desktop Views) */}
      <div className="absolute top-2 left-0 w-28 h-40 sm:w-40 sm:h-56 lg:w-56 lg:h-72 pointer-events-none z-10 animate-fly-across">
        <img
          src="/assets/teddy_balloon.png"
          alt="Teddy in Hot Air Balloon"
          className="w-full h-full object-contain drop-shadow-xl animate-float"
        />
      </div>

      {/* Centered Invitation Text Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto pb-12 sm:pb-14">
        {/* THE BOSS BABY Logo */}
        <div className="mb-[89px] mt-2 sm:mt-0">
          <img
            src="/assets/boss_baby_logo.png"
            alt="The Boss Baby"
            className="h-24 sm:h-32 lg:h-36 object-contain drop-shadow-md mx-auto"
          />
        </div>

        {/* Lead-in Invitation Text */}
        <ScrollReveal delay={80}>
          <p className="font-playfair italic font-bold text-sm sm:text-base lg:text-xl text-[#0c3b6e] leading-snug max-w-full sm:max-w-2xl px-1 mb-1 sm:mb-2">
            With Love and Excitement, We Invite You to
            <br />
            Join Us As We Celebrate the
          </p>
        </ScrollReveal>

        {/* Aligned [Boss Baby 1] + st Birthday at bottom of 1, then AARAV below */}
        <ScrollReveal delay={200} className="w-full">
          <div className="flex flex-col items-center text-center w-full">
            <div className="flex items-end justify-center">
              <img
                src="/assets/baby_boss_character.png"
                alt="Boss Baby Character"
                className="w-32 h-36 sm:w-40 sm:h-48 lg:w-44 lg:h-52 object-contain drop-shadow-lg flex-shrink-0 relative z-10"
              />

              <span className="font-playfair italic font-bold text-3xl sm:text-5xl lg:text-6xl text-[#0c3b6e] tracking-tight leading-none whitespace-nowrap -ml-3 sm:-ml-4 lg:-ml-5 pb-3.5 sm:pb-5 lg:pb-6 sm:relative sm:left-[25px]">
                <span className="text-2xl sm:text-4xl lg:text-5xl mr-1 text-[#b45309] sm:absolute sm:top-[-32px] sm:left-[-30px] sm:text-[38px]">
                  st
                </span>
                Birthday
              </span>
            </div>

            <h2 className="font-baloo font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#0f2b5b] tracking-wider leading-none mt-2 drop-shadow-[0_2px_10px_rgba(251,191,36,0.35)]">
              AARAV
            </h2>
          </div>
        </ScrollReveal>

        {/* Open Invitation Action Button */}
        <ScrollReveal delay={340}>
          <div className="mt-5 sm:mt-4 flex flex-col items-center">
            <button
              onClick={onOpen}
              className="group relative px-6 sm:px-7 py-2.5 rounded-full bg-gradient-to-r from-baby-blue-500 via-baby-blue-600 to-baby-blue-700 text-white font-poppins font-bold text-xs sm:text-sm tracking-wider btn-stitched flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-200 group-hover:rotate-45 transition-transform duration-300" />
              <span>OPEN YOUR INVITATION</span>
              <Heart className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-white text-white group-hover:scale-125 transition-transform duration-300" />
            </button>
            <span className="text-[11px] sm:text-xs font-poppins text-[#1e3a5f] mt-2 flex items-center gap-1.5">
              Click to enter the celebration <ChevronDown className="w-4 h-4 animate-bounce text-baby-blue-600" />
            </span>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
