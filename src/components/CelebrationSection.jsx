import React from 'react';
import { Sparkles } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const GOLDEN_PARTICLES = [
  { top: '8%', left: '12%', size: 'w-2 h-2', delay: '0s', duration: '4s' },
  { top: '14%', right: '14%', size: 'w-2.5 h-2.5', delay: '0.8s', duration: '4.6s' },
  { top: '26%', left: '6%', size: 'w-1.5 h-1.5', delay: '1.4s', duration: '3.8s' },
  { top: '30%', right: '8%', size: 'w-2 h-2', delay: '0.4s', duration: '5s' },
  { top: '46%', left: '16%', size: 'w-2 h-2', delay: '1.9s', duration: '4.2s' },
  { top: '48%', right: '15%', size: 'w-1.5 h-1.5', delay: '1.1s', duration: '4.8s' },
  { top: '62%', left: '9%', size: 'w-2.5 h-2.5', delay: '0.6s', duration: '5.2s' },
  { top: '65%', right: '10%', size: 'w-2 h-2', delay: '1.6s', duration: '4.4s' },
];

export default function CelebrationSection() {
  return (
    <section
      id="celebrate"
      className="relative pt-8 sm:pt-10 pb-16 sm:pb-24 overflow-x-clip"
    >
      {/* Mobile Background Image (< md) spanning continuously across both upper & video sections */}
      <div
        className="md:hidden absolute -top-28 inset-x-0 bottom-0 bg-[length:100%_100%] bg-no-repeat pointer-events-none"
        style={{
          backgroundImage: "url('/assets/blue_gold_mobile.png')",
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 150px, black 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 150px, black 100%)',
        }}
      />

      {/* Desktop / Tablet Background Image (>= md) spanning continuously across both upper & video sections */}
      <div
        className="hidden md:block absolute -top-28 inset-x-0 bottom-0 bg-[length:100%_100%] bg-no-repeat pointer-events-none"
        style={{
          backgroundImage: "url('/assets/blue_gold.png')",
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 150px, black 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 150px, black 100%)',
        }}
      />

      {/* Subtle Floating Golden Particles & Sparkles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {GOLDEN_PARTICLES.map((particle, idx) => (
          <span
            key={idx}
            className={`absolute ${particle.size} rounded-full bg-amber-300/85 shadow-[0_0_12px_rgba(251,191,36,0.9)] animate-float`}
            style={{
              top: particle.top,
              left: particle.left,
              right: particle.right,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      {/* Upper Section: Royal Little Prince Heading, Description & Family Illustration */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-3rem)] flex flex-col justify-start">
        {/* Left & Right Animated Festive Balloons */}
        <div className="absolute top-36 sm:top-44 left-0 sm:-left-6 lg:-left-16 w-20 sm:w-32 lg:w-44 pointer-events-none animate-float z-0">
          <img
            src="/assets/festive_balloon.png"
            alt="Left Festive Balloons"
            className="w-full h-auto object-contain drop-shadow-lg"
          />
        </div>
        <div className="absolute top-36 sm:top-44 right-0 sm:-right-6 lg:-right-16 w-20 sm:w-32 lg:w-44 pointer-events-none animate-float-slow z-0">
          <img
            src="/assets/festive_balloon.png"
            alt="Right Festive Balloons"
            className="w-full h-auto object-contain drop-shadow-lg scale-x-[-1]"
          />
        </div>

        <div
          className="relative z-10 flex flex-col items-center text-center pt-2 pb-[21rem] sm:p-[55px] sm:mb-[31px] sm:-mt-12"
          style={{
            marginTop: "177px",
            paddingBottom: "0px",
          }}
        >
          <ScrollReveal delay={60}>
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/85 border border-amber-300 text-[#0f2b5b] text-[11px] sm:text-xs font-semibold uppercase tracking-widest shadow-sm mb-3">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              <span>Royal Little Prince</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={160}>
            <h2 className="font-playfair text-3xl sm:text-5xl lg:text-[3.25rem] font-bold text-[#0f2b5b] tracking-tight leading-tight">
              Let’s Celebrate Our Little Prince!
            </h2>
          </ScrollReveal>

          {/* Subtle Gold Decorative Separator */}
          <ScrollReveal delay={240}>
            <div className="flex items-center justify-center gap-3 my-2.5 sm:my-3 w-44 sm:w-64">
              <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent to-amber-400" />
              <span className="w-2 h-2 rotate-45 bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
              <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent to-amber-400" />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={320}>
            <p className="font-poppins text-sm sm:text-base lg:text-lg text-[#1e3a5f] max-w-2xl leading-relaxed font-medium">
              One whole year of first steps, sunny giggles, and endless wonder. Help us blow out his 1st birthday candle and enjoy an afternoon filled with sweet treats, laughter, and magic!
            </p>
          </ScrollReveal>

          {/* Centered Transparent Family Celebration Illustration */}
          <ScrollReveal delay={400} className="w-full flex justify-center">
            <div className="mt-4 sm:mt-6 w-full flex justify-center relative">
              <img
                src="/assets/final_celebration_family.png"
                alt="Let's Celebrate My 1st Birthday Family"
                className="relative z-10 max-h-[48vh] sm:max-h-[54vh] w-auto object-contain drop-shadow-[0_18px_35px_rgba(15,43,91,0.18)] mx-auto"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Animated Cheerful Toy Train Track (continuous one-way loop at constant speed, blended bottom) */}
      <div className="relative z-10 w-full py-2 sm:py-4 overflow-hidden pointer-events-none">
        <div className="w-64 sm:w-80 lg:w-96 animate-train-loop">
          <img
            src="/assets/Cheerful_toy.png"
            alt="Cheerful Toy Train"
            className="w-full h-auto object-contain drop-shadow-[0_12px_20px_rgba(15,43,91,0.16)]"
            style={{
              maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)',
            }}
          />
        </div>
      </div>

      {/* Smooth Transition & Lower Section: Thank You + Right-Side Teddy + Centered Blended Video */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex flex-col items-center justify-center pt-20 sm:pt-24 pb-12">
        {/* Thank You Message Centered + Seesaw Horse on Left + Seesaw Teddy Bear on Right */}
        <div className="relative w-full max-w-3xl mx-auto mb-4 sm:mb-5 flex flex-col items-center justify-center gap-4 -mt-[29px] sm:mt-0">
          {/* Seesaw Rocking Horse on Left Side of Thank You Content */}
          <div className="sm:absolute sm:-left-4 lg:-left-8 sm:top-1/2 sm:-translate-y-1/2 w-24 sm:w-32 lg:w-36 flex-shrink-0 pointer-events-none">
            <img
              src="/assets/rocking_horse.png"
              alt="Rocking Horse"
              className="w-full h-auto object-contain drop-shadow-[0_14px_28px_rgba(15,43,91,0.2)] animate-seesaw"
            />
          </div>

          <div className="text-center max-w-xl mx-auto">
            <ScrollReveal delay={80}>
              <h3 className="font-playfair font-bold text-3xl sm:text-4xl lg:text-5xl text-[#0f2b5b] tracking-tight">
                Thank You! 💙
              </h3>
            </ScrollReveal>
            <ScrollReveal delay={180}>
              <p className="font-poppins text-sm sm:text-base text-[#1e3a5f] font-medium mt-2.5 leading-relaxed">
                Thank you for celebrating our little prince’s 1st birthday with us.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={280}>
              <p className="font-poppins text-xs sm:text-sm text-[#0284c7] font-medium mt-1 leading-relaxed">
                Your love, blessings, and presence made our day special.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={380}>
              <p className="font-script text-2xl sm:text-3xl text-[#b45309] mt-2 drop-shadow-sm">
                With love and gratitude! ✨
              </p>
            </ScrollReveal>
          </div>

          {/* Animated Cute Teddy Bear on Right Side of Thank You Content */}
          <div className="sm:absolute sm:-right-4 lg:-right-8 sm:top-1/2 sm:-translate-y-1/2 w-24 sm:w-32 lg:w-36 flex-shrink-0 pointer-events-none">
            <img
              src="/assets/teddy_bottom.png"
              alt="Teddy Bear"
              className="w-full h-auto object-contain drop-shadow-[0_14px_28px_rgba(15,43,91,0.2)] animate-seesaw"
            />
          </div>
        </div>

        {/* Centered Video (Moved Slightly Lower, Clear Full View + Corner/Edge Blend) */}
        <div
          className="relative mt-2 sm:mt-3 w-full md:max-w-2xl lg:max-w-3xl mx-auto aspect-video rounded-[2.5rem] overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%)',
            maskComposite: 'intersect',
            WebkitMaskComposite: 'source-in',
          }}
        >
          {/* Birthday Video (Both Mobile & Desktop) */}
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          >
            <source src="/assets/playing_video.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-0 left-0 right-0 z-20 px-3 py-2 sm:py-2.5 md:py-5 text-center text-[10px] sm:text-xs md:text-[16px] font-sans text-[#142B50]/90 md:text-[#142B50]/80 pointer-events-auto bg-white/70 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none border-t border-white/40 md:border-t-0 shadow-[0_-4px_12px_rgba(255,255,255,0.5)] md:shadow-none">
        <div className="max-w-[1080px] mx-auto flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 leading-relaxed">
          <span>
            Designed &amp; Developed by{' '}
            <a
              href="https://www.izonetech.in/?utm_source=chatgpt.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#142B50] hover:text-[#557BAA] underline decoration-[#C5A15B]/60 underline-offset-2 transition-colors"
            >
              iZone Technologies
            </a>
          </span>
          <span className="hidden sm:inline text-[#C5A15B]/70" aria-hidden="true">
            |
          </span>
          <span>
            Want an e-invitation like this?{' '}
            <a
              href="https://wa.me/919943077284?utm_source=chatgpt.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#142B50] hover:text-[#557BAA] underline decoration-[#C5A15B]/60 underline-offset-2 transition-colors"
            >
              Contact us on WhatsApp
            </a>
          </span>
        </div>
      </footer>
    </section>
  );
}
