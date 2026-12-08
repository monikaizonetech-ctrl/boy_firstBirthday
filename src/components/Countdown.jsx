import React, { useState, useEffect } from 'react';
import { Crown } from 'lucide-react';
import { invitationData } from '../data/invitationData';

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const target = new Date(invitationData.eventDateString).getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { label: 'DAYS', value: timeLeft.days },
    { label: 'HOURS', value: timeLeft.hours },
    { label: 'MINUTES', value: timeLeft.minutes },
    { label: 'SECONDS', value: timeLeft.seconds }
  ];

  return (
    <div className="w-full max-w-lg mx-auto my-3 sm:my-4">
      {/* Golden Crown & Divider Header */}
      <div className="flex flex-col items-center justify-center mb-2.5">
        <div className="flex items-center gap-2 mb-1">
          <span className="h-[1px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#ca8a04]/70" />
          <Crown className="w-4 h-4 sm:w-5 sm:h-5 text-[#eab308] fill-[#facc15]" />
          <span className="h-[1px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#ca8a04]/70" />
        </div>
        <span className="font-poppins font-bold text-[10px] sm:text-xs tracking-[0.18em] uppercase text-[#0c3b6e]">
          ✦ COUNTDOWN TO THE SPECIAL DAY ✦
        </span>
      </div>

      {/* 4 Gold-Bordered White Frosted Countdown Boxes */}
      <div className="grid grid-cols-4 gap-2 sm:gap-3.5 px-1">
        {timeBlocks.map((block, idx) => (
          <div
            key={idx}
            className="flex flex-col items-center justify-center py-2 px-1 sm:py-2.5 sm:px-3 rounded-2xl bg-white/90 backdrop-blur-sm border-2 border-[#eab308]/75 shadow-[0_4px_15px_rgba(12,59,110,0.12)]"
          >
            <span className="font-baloo font-extrabold text-xl sm:text-3xl text-[#0c3b6e] leading-none">
              {String(block.value).padStart(2, '0')}
            </span>
            <span className="font-poppins text-[9px] sm:text-[10px] font-bold tracking-wider text-[#0c3b6e]/80 mt-0.5 uppercase">
              {block.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
