import React from 'react';
import { PLATFORM_LINKS, PlatformLink } from '../data/artistData';
import { PlatformGlyph } from './PlatformIcons';
import { SplitText } from './AnimatedText';

interface PlatformStripProps {
  title?: string;
  subtitle?: string;
  filter?: 'all' | 'streaming' | 'social';
}

export const PlatformStrip: React.FC<PlatformStripProps> = ({
  title = 'Listen Everywhere',
  subtitle = 'Stream and follow JustCallMe_Detroit across all official platforms.',
  filter = 'all',
}) => {
  const links: PlatformLink[] =
    filter === 'all'
      ? PLATFORM_LINKS
      : PLATFORM_LINKS.filter((item) => item.category === filter);

  return (
    <div className="gsap-reveal">
      <div className="mb-6">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
          <SplitText text={title} mode="words" />
        </h2>
        <p className="mt-2 text-sm sm:text-base text-[#A4A0A8] max-w-2xl">
          {subtitle}
        </p>
      </div>

      <div
        className="gsap-stagger-grid grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3"
        role="list"
        aria-label="Official platform links"
      >
        {links.map((platform) => (
          <a
            key={platform.id}
            href={platform.url}
            target="_blank"
            rel="noopener noreferrer"
            role="listitem"
            className="gsap-stagger-item group card-gold-hover flex flex-col items-center justify-center gap-2.5 border border-white/10 bg-[#1B1A1F] px-4 py-5 text-[#F2CA50] hover:bg-[#222027] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2CA50] min-h-[88px]"
          >
            <PlatformGlyph
              id={platform.id}
              className="w-6 h-6 text-[#F2CA50] transition-transform duration-200 group-hover:scale-110"
            />
            <span className="font-sans text-xs font-bold tracking-wider uppercase text-[#F4F1EA] whitespace-nowrap">
              {platform.name}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};
