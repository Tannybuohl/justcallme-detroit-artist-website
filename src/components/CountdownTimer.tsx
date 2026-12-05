import React, { useEffect, useRef, useState } from 'react';
import { ARTIST_INFO } from '../data/artistData';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  released: boolean;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(ARTIST_INFO.debutAlbum.releaseIso).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, released: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    released: false,
  };
}

export const CountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());
  const prevValuesRef = useRef<Record<string, string>>({});

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (timeLeft.released) {
    return (
      <div className="inline-block border border-[#F2CA50]/50 bg-[#1B1A1F] px-5 py-3">
        <span className="font-mono text-sm font-semibold tracking-widest text-[#F2CA50] uppercase">
          OUT NOW — STREAMING EVERYWHERE
        </span>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Mins', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Secs', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <div
      className="grid grid-cols-4 gap-2 sm:gap-3 max-w-md"
      role="timer"
      aria-live="off"
      aria-label="Countdown to NOW THEY SEEING ME album release"
    >
      {units.map((unit) => {
        const prev = prevValuesRef.current[unit.label];
        const didChange = prev !== undefined && prev !== unit.value;
        prevValuesRef.current[unit.label] = unit.value;

        return (
          <div
            key={unit.label}
            className="border border-[#F2CA50]/25 bg-[#1B1A1F] px-2 py-3 sm:px-4 sm:py-4 text-center overflow-hidden"
          >
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#F2CA50] leading-none">
              <span
                key={didChange ? `${unit.label}-${unit.value}` : unit.label}
                className={didChange ? 'animate-digit-flip' : 'inline-block'}
              >
                {unit.value}
              </span>
            </div>
            <div className="mt-2 font-mono text-[11px] uppercase tracking-widest text-[#A4A0A8]">
              {unit.label}
            </div>
          </div>
        );
      })}
    </div>
  );
};
