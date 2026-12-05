import React from 'react';

const TICKER_TEXT = 'CLAP BACK — OUT NOW — NOW THEY SEEING ME — DEC 24, 2026';

export const MarqueeTicker: React.FC = () => {
  const items = Array.from({ length: 6 }, (_, i) => i);

  return (
    <div
      className="w-full overflow-hidden border-y border-[#F2CA50]/20 bg-[#1B1A1F] py-2.5 select-none"
      aria-label="Release announcement ticker"
    >
      <div className="animate-marquee-track">
        <div className="flex items-center gap-8 pr-8 shrink-0">
          {items.map((idx) => (
            <span
              key={`a-${idx}`}
              className="font-mono text-xs tracking-[0.22em] text-[#F2CA50] whitespace-nowrap shrink-0 uppercase"
            >
              {TICKER_TEXT}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-8 pr-8 shrink-0" aria-hidden="true">
          {items.map((idx) => (
            <span
              key={`b-${idx}`}
              className="font-mono text-xs tracking-[0.22em] text-[#F2CA50] whitespace-nowrap shrink-0 uppercase"
            >
              {TICKER_TEXT}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
