import React from 'react';
import { MapPin, Calendar } from 'lucide-react';
import Countdown from './Countdown';
import ScrollReveal from './ScrollReveal';
import { invitationData } from '../data/invitationData';

export default function BirthdayDetails() {
  // Google Calendar Link generator
  const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    invitationData.babyName + "'s 1st Birthday & Christening"
  )}&dates=20261219T160000/20261219T200000&details=${encodeURIComponent(
    "Join us in celebrating " + invitationData.babyName + "'s 1st Birthday Celebration!"
  )}&location=${encodeURIComponent(invitationData.venue + ', ' + invitationData.address)}`;

  return (
    <section
      id="details"
      className="relative min-h-screen w-full overflow-x-clip select-none flex flex-col justify-between pb-36 sm:pb-48 lg:pb-12"
    >
      {/* Mobile Background Image (< md) spreading smoothly from section 1 */}
      <div
        className="md:hidden absolute -top-28 inset-x-0 bottom-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{
          backgroundImage: "url('/assets/second_page_mobile.png')",
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 120px, black calc(100% - 120px), transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 120px, black calc(100% - 120px), transparent 100%)',
        }}
      />

      {/* Desktop / Tablet Background Image (>= md) spreading smoothly from section 1 */}
      <div
        className="hidden md:block absolute -top-28 inset-x-0 bottom-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{
          backgroundImage: "url('/assets/second_page_desktop.png')",
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 120px, black calc(100% - 120px), transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 120px, black calc(100% - 120px), transparent 100%)',
        }}
      />

      {/* Left Side Animated Balloon Cluster (Both Mobile & Desktop) */}
      <div className="absolute top-16 sm:top-20 lg:top-24 left-1 sm:left-6 lg:left-16 z-10 pointer-events-none animate-float">
        <img
          src="/assets/balloon_cluster_sage.png"
          alt="Left Balloon Cluster"
          className="w-20 h-28 sm:w-32 sm:h-44 lg:w-44 lg:h-60 object-contain drop-shadow-lg"
        />
      </div>

      {/* Right Side Animated Balloon Cluster (Both Mobile & Desktop) */}
      <div className="absolute top-16 sm:top-20 lg:top-24 right-1 sm:right-6 lg:right-16 z-10 pointer-events-none animate-float-slow">
        <img
          src="/assets/balloon_cluster_sage.png"
          alt="Right Balloon Cluster"
          className="w-20 h-28 sm:w-32 sm:h-44 lg:w-44 lg:h-60 object-contain drop-shadow-lg scale-x-[-1]"
        />
      </div>

      {/* Main Centered Content */}
      <div className="relative z-20 flex flex-col items-center justify-start pt-2 sm:pt-4 lg:pt-6 px-3 sm:px-6 max-w-2xl mx-auto w-full">
        {/* Top Center: baby_1 resting on top of blue_ribbon with "You Are Invited!" inside ribbon */}
        <div className="relative flex flex-col items-center w-full">
          <img
            src="/assets/baby_1.png"
            alt="Boss Baby"
            className="relative z-20 w-44 h-40 sm:w-60 lg:w-72 object-contain drop-shadow-xl"
          />

          <div className="relative z-10 w-72 sm:w-96 lg:w-[30rem] -mt-12 flex items-center justify-center">
            <img
              src="/assets/blue_ribbon.png"
              alt="Royal Blue Ribbon"
              className="w-full object-contain drop-shadow-lg pointer-events-none"
            />
            <h2 className="absolute inset-0 flex items-center justify-center pb-2 sm:pb-3 font-playfair italic font-bold text-xl sm:text-3xl lg:text-4xl text-white tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]">
              You Are Invited!
            </h2>
          </div>
        </div>

        {/* Subtitle below ribbon */}
        <ScrollReveal delay={140}>
          <p className="font-poppins font-semibold text-xs sm:text-sm text-[#0c3b6e] text-center max-w-md -mt-1 leading-snug drop-shadow-sm">
            Join us to celebrate our little prince’s special
            <br className="hidden sm:block" /> first birthday &amp; christening celebration.
          </p>
        </ScrollReveal>

        {/* Countdown Section */}
        <ScrollReveal delay={240} className="w-full flex justify-center">
          <Countdown />
        </ScrollReveal>

        {/* Frosted 2x2 Event Details Panel */}
        <ScrollReveal delay={340} className="w-full max-w-xl">
        <div className="w-full bg-white/75 backdrop-blur-md rounded-3xl border border-white/90 shadow-[0_8px_30px_rgba(12,59,110,0.12)] overflow-hidden mt-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 divide-[#bae6fd]/70">
            {/* 1. Little Gentleman */}
            <div className="flex items-center gap-3 p-3.5 sm:p-4 sm:border-r sm:border-b border-[#bae6fd]/70">
              <div className="w-11 h-11 flex-shrink-0 rounded-2xl bg-white/90 border border-[#eab308]/50 p-1.5 shadow-sm flex items-center justify-center">
                <img src="/assets/baby_bear.png" alt="Little Gentleman" className="w-full h-full object-contain" />
              </div>
              <div className="min-w-0">
                <span className="font-poppins text-[10px] font-bold uppercase tracking-wider text-[#0284c7] block">
                  LITTLE GENTLEMAN
                </span>
                <h3 className="font-playfair italic font-bold text-lg sm:text-xl text-[#0c3b6e] leading-tight truncate">
                  {invitationData.babyName}
                </h3>
                <p className="font-poppins text-[11px] font-medium text-slate-600">
                  Turning 1 Year Old
                </p>
              </div>
            </div>

            {/* 2. Date */}
            <div className="flex items-center gap-3 p-3.5 sm:p-4 sm:border-b border-[#bae6fd]/70">
              <div className="w-11 h-11 flex-shrink-0 rounded-2xl bg-white/90 border border-[#38bdf8]/40 p-1.5 shadow-sm flex items-center justify-center">
                <img src="/assets/icon_calendar.png" alt="Date" className="w-full h-full object-contain" />
              </div>
              <div className="min-w-0">
                <span className="font-poppins text-[10px] font-bold uppercase tracking-wider text-[#0284c7] block">
                  DATE
                </span>
                <h3 className="font-baloo font-bold text-sm sm:text-base text-[#0c3b6e] leading-tight">
                  {invitationData.formattedDate}
                </h3>
                <p className="font-poppins text-[11px] font-medium text-slate-600">
                  Save the date!
                </p>
              </div>
            </div>

            {/* 3. Time */}
            <div className="flex items-center gap-3 p-3.5 sm:p-4 sm:border-r border-[#bae6fd]/70">
              <div className="w-11 h-11 flex-shrink-0 rounded-2xl bg-white/90 border border-[#38bdf8]/40 p-1.5 shadow-sm flex items-center justify-center">
                <img src="/assets/icon_clock.png" alt="Time" className="w-full h-full object-contain" />
              </div>
              <div className="min-w-0">
                <span className="font-poppins text-[10px] font-bold uppercase tracking-wider text-[#0284c7] block">
                  TIME
                </span>
                <h3 className="font-baloo font-bold text-sm sm:text-base text-[#0c3b6e] leading-tight">
                  {invitationData.eventTime}
                </h3>
                <p className="font-poppins text-[11px] font-medium text-slate-600">
                  Ceremony starts at 5:00 PM
                </p>
              </div>
            </div>

            {/* 4. Venue */}
            <div className="flex items-center gap-3 p-3.5 sm:p-4">
              <div className="w-11 h-11 flex-shrink-0 rounded-2xl bg-white/90 border border-[#38bdf8]/40 p-1.5 shadow-sm flex items-center justify-center">
                <img src="/assets/icon_location.png" alt="Venue" className="w-full h-full object-contain" />
              </div>
              <div className="min-w-0">
                <span className="font-poppins text-[10px] font-bold uppercase tracking-wider text-[#0284c7] block">
                  VENUE
                </span>
                <h3 className="font-baloo font-bold text-sm sm:text-base text-[#0c3b6e] leading-tight">
                  {invitationData.venue}
                </h3>
                <p className="font-poppins text-[10px] sm:text-[11px] font-medium text-slate-600 leading-snug">
                  {invitationData.address}
                </p>
              </div>
            </div>
          </div>
        </div>
        </ScrollReveal>

        {/* Action Buttons: VIEW LOCATION & ADD TO CALENDAR */}
        <ScrollReveal delay={420} className="w-full flex justify-center">
        <div className="w-full max-w-lg grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 px-2">
          <a
            href={invitationData.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#0369a1] via-[#0284c7] to-[#0ea5e9] text-white font-poppins font-bold text-xs sm:text-sm tracking-wider border-2 border-[#facc15]/80 shadow-md hover:shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
          >
            <MapPin className="w-4 h-4 text-[#fef08a]" />
            <span>VIEW LOCATION</span>
          </a>

          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-white/90 backdrop-blur-sm text-[#0c3b6e] font-poppins font-bold text-xs sm:text-sm tracking-wider border-2 border-[#eab308]/80 shadow-md hover:bg-white hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4 text-[#0284c7]" />
            <span>ADD TO CALENDAR</span>
          </a>
        </div>
        </ScrollReveal>
      </div>

      {/* Bottom-Left Corner: baby_2 */}
      <div className="absolute bottom-0 left-0 z-20 pointer-events-none">
        <img
          src="/assets/baby_2.png"
          alt="Boss Baby Sunglasses"
          className="w-36 h-44 sm:w-52 sm:h-60 lg:w-68 lg:h-76 object-contain object-bottom drop-shadow-xl"
        />
      </div>

      {/* Bottom-Right Corner: baby_3 */}
      <div className="absolute bottom-0 right-0 z-20 pointer-events-none">
        <img
          src="/assets/baby_3.png"
          alt="Boss Baby Crown"
          className="w-36 h-44 sm:w-52 sm:h-60 lg:w-68 lg:h-76 object-contain object-bottom drop-shadow-xl"
        />
      </div>
    </section>
  );
}
