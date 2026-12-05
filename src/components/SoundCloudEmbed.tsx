import React from 'react';
import { TrackItem, formatPlays, getSoundCloudEmbedUrl } from '../data/artistData';

interface SoundCloudEmbedProps {
  track: TrackItem;
  compact?: boolean;
}

export const SoundCloudEmbed: React.FC<SoundCloudEmbedProps> = ({ track, compact = false }) => {
  return (
    <article className="gsap-stagger-item group border border-white/10 bg-[#1B1A1F] transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:border-[#F2CA50]/45">
      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="min-w-0">
            <h3 className="font-display text-base sm:text-lg font-bold text-[#F4F1EA] truncate">
              {track.title}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-xs text-[#A4A0A8] tabular-nums">
              <span>{track.date}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#F2CA50]">{formatPlays(track.plays)} plays</span>
              {track.note && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#F4F1EA]/80">{track.note}</span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="w-full overflow-hidden border border-white/10 bg-[#141316]">
          <iframe
            title={`${track.title} — JustCallMe_Detroit on SoundCloud`}
            width="100%"
            height={compact ? '220' : '260'}
            scrolling="no"
            frameBorder="no"
            allow="autoplay"
            src={getSoundCloudEmbedUrl(track.slug)}
            className="block w-full"
          />
        </div>
      </div>
    </article>
  );
};
