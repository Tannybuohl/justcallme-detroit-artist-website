import React from 'react';

interface MarqueeTickerProps {
  text?: string;
  reverse?: boolean;
  className?: string;
}

const DEFAULT_TICKER_TEXT = 'CLAP BACK — OUT NOW — NOW THEY SEEING ME — DEC 24, 2026';

export const MarqueeTicker: React.FC<MarqueeTickerProps> = ({
  text = DEFAULT_TICKER_TEXT,
  reverse = false,
  className = '',
}) => {
  const items = Array.from({ length: 6 }, (_, i) => i);

  return (
    <div
      className={`w-full overflow-hidden border-y border-[#F2CA50]/20 bg-[#1B1A1F] py-2.5 select-none ${className}`}
      aria-label="Release announcement ticker"
    >
      <div className={reverse ? 'animate-marquee-track-reverse' : 'animate-marquee-track'}>
        <div className="flex items-center shrink-0">
          {items.map((idx) => (
            <span
              key={`a-${idx}`}
              className="font-mono text-xs tracking-[0.22em] text-[#F2CA50] whitespace-nowrap shrink-0 uppercase pr-10"
            >
              {text}
            </span>
          ))}
        </div>
        <div className="flex items-center shrink-0" aria-hidden="true">
          {items.map((idx) => (
            <span
              key={`b-${idx}`}
              className="font-mono text-xs tracking-[0.22em] text-[#F2CA50] whitespace-nowrap shrink-0 uppercase pr-10"
            >
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
