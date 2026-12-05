import React from 'react';
import { ExternalLink, Play, Disc3 } from 'lucide-react';
import {
  ARTIST_INFO,
  ARTWORK,
  FULL_CATALOG,
  YOUTUBE_VIDEOS,
  formatPlays,
} from '../data/artistData';
import { SoundCloudEmbed } from '../components/SoundCloudEmbed';
import { PlatformStrip } from '../components/PlatformStrip';
import { CountdownTimer } from '../components/CountdownTimer';
import { ResilientImage } from '../components/ResilientImage';
import { SplitText } from '../components/AnimatedText';
import { MarqueeTicker } from '../components/MarqueeTicker';

export const MusicPage: React.FC = () => {
  const cyberMondayTrack = FULL_CATALOG[0];

  return (
    <div>
      {/* 1. FEATURED SINGLE — Clap Back with YouTube Short player */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-b border-white/10">
        <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="inline-block bg-[#B1031E] text-[#F4F1EA] font-mono text-xs font-bold tracking-[0.2em] uppercase px-3 py-1">
                OUT NOW
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-[#A4A0A8]">
                Featured Single · {ARTIST_INFO.label}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#F2CA50]">
              <SplitText text="Clap Back" mode="chars" />
            </h1>
            <p className="mt-3 text-base text-[#A4A0A8] leading-relaxed max-w-xl">
              {ARTIST_INFO.clapBack.fullTitle}. Watch and stream the official release directly via YouTube.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={ARTIST_INFO.clapBack.youtubeWatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#F2CA50] text-[#141316] text-sm font-bold uppercase tracking-wider hover:bg-[#f7d875] transition-colors whitespace-nowrap"
              >
                <span>Listen Now</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="gsap-clip-reveal group mt-8 w-44 border border-[#F2CA50]/35 bg-[#1B1A1F] p-2 overflow-hidden">
              <ResilientImage
                src={ARTWORK.clapBack}
                alt="Clap Back single artwork"
                title="CLAP BACK"
                className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                containerClassName="aspect-square bg-[#141316]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 border border-white/15 bg-[#1B1A1F] p-4 sm:p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50] mb-3">
              YouTube Short Player
            </p>
            <div className="relative w-full aspect-[9/16] max-h-[450px] mx-auto overflow-hidden border border-white/10 bg-[#141316]">
              <iframe
                title="Clap Back — JustCallMe_Detroit | No Walls Records"
                src={ARTIST_INFO.clapBack.youtubeEmbedUrl}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ALBUM SECTION — NOW THEY SEEING ME + In The Clouds preview */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-b border-white/10">
        <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div
            data-parallax-y="-18"
            className="gsap-clip-reveal group card-gold-hover lg:col-span-5 border border-[#F2CA50]/35 bg-[#1B1A1F] p-3 overflow-hidden"
          >
            <ResilientImage
              src={ARTWORK.nowTheySeeingMe}
              alt="NOW THEY SEEING ME album artwork"
              title="NOW THEY SEEING ME"
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              containerClassName="w-full aspect-square bg-[#141316]"
            />
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
                Debut Album · {ARTIST_INFO.debutAlbum.trackCount} Songs · {ARTIST_INFO.debutAlbum.releaseDateLabel}
              </p>
              <h2
                data-scramble-text={ARTIST_INFO.debutAlbum.title}
                className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA]"
              >
                {ARTIST_INFO.debutAlbum.title}
              </h2>
              <p className="mt-3 text-base text-[#A4A0A8]">
                Released independently through {ARTIST_INFO.label}. Full 13-track project arriving December 24, 2026.
              </p>
              <div className="mt-6">
                <CountdownTimer />
              </div>
            </div>

            <div className="border border-white/15 bg-[#1B1A1F] p-4 sm:p-5 flex items-center gap-4">
              <div className="w-20 h-20 shrink-0 border border-[#F2CA50]/30">
                <ResilientImage
                  src={ARTWORK.inTheClouds}
                  alt="In The Clouds preview artwork"
                  title="In The Clouds"
                  containerClassName="w-full h-full bg-[#141316]"
                />
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
                  Unreleased Album Track Preview
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#F4F1EA]">
                  In The Clouds
                </h3>
                <p className="mt-1 text-sm text-[#A4A0A8]">
                  Preview card only — full audio drops with NOW THEY SEEING ME on Dec 24, 2026.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarqueeTicker
        text="CLAP BACK — OUT NOW — NOW THEY SEEING ME — DEC 24, 2026"
        reverse
      />

      {/* 3. FULL CATALOG — All 23 tracks newest first with inline SoundCloud embeds */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-white/10">
        <div className="gsap-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
              Verified SoundCloud Discography
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA]">
              <SplitText text="Full Catalog" mode="words" />
            </h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#A4A0A8] tabular-nums">
            {FULL_CATALOG.length} Tracks · Newest First
          </p>
        </div>

        <div className="gsap-stagger-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FULL_CATALOG.map((track) => (
            <SoundCloudEmbed key={track.slug} track={track} compact />
          ))}
        </div>
      </section>

      {/* 4. SINGLES & EPs — MY INTRODUCTION EP, Nightmares & Dreams, Never Enough */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-b border-white/10">
        <div className="gsap-reveal mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
            Key Releases
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA]">
            <SplitText text="Singles & EPs" mode="words" />
          </h2>
        </div>

        <div className="gsap-stagger-grid grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="gsap-stagger-item card-gold-hover border border-white/15 bg-[#1B1A1F] p-6 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
                EP · {ARTIST_INFO.ep.year}
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F4F1EA]">
                {ARTIST_INFO.ep.title}
              </h3>
              <p className="mt-3 text-sm text-[#A4A0A8] leading-relaxed">
                2026 introductory EP setting the foundation for JustCallMe_Detroit’s independent run with No Walls Records.
              </p>
            </div>
            <p className="mt-6 font-mono text-xs text-[#F2CA50] uppercase tracking-wider">
              {ARTIST_INFO.label}
            </p>
          </article>

          <article className="gsap-stagger-item card-gold-hover border border-white/15 bg-[#1B1A1F] p-6 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
                Flagship Single · 15 Sep 2026
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F4F1EA]">
                Nightmares &amp; Dreams
              </h3>
              <p className="mt-3 text-sm text-[#A4A0A8] leading-relaxed">
                Flagship single carrying 1,800+ plays across SoundCloud, capturing the trenches-to-vision focus.
              </p>
            </div>
            <p className="mt-6 font-mono text-xs text-[#F2CA50] tabular-nums">
              1,964 verified plays
            </p>
          </article>

          <article className="gsap-stagger-item card-gold-hover border border-white/15 bg-[#1B1A1F] p-6 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
                The Pain Record · 15 Sep 2026
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F4F1EA]">
                Never Enough
              </h3>
              <p className="mt-3 text-sm text-[#A4A0A8] leading-relaxed">
                Signature Pain Music release with 1,300+ plays, pairing heavy 808 weight with raw Soul Trap vocals.
              </p>
            </div>
            <p className="mt-6 font-mono text-xs text-[#F2CA50] tabular-nums">
              1,530 verified plays
            </p>
          </article>
        </div>
      </section>

      {/* 5. TAPES — Cyber Monday Tape (newest), Party Mixtape coming soon */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-b border-white/10">
        <div className="gsap-reveal mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
            Mixtapes &amp; Tapes
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA]">
            <SplitText text="Tapes" mode="words" />
          </h2>
        </div>

        <div className="gsap-stagger-grid grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="gsap-stagger-item card-gold-hover border border-[#F2CA50]/35 bg-[#1B1A1F] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
                <Disc3 className="w-4 h-4" aria-hidden="true" />
                <span>Newest Tape · {cyberMondayTrack.date}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
                {cyberMondayTrack.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#A4A0A8]">
                Released {cyberMondayTrack.date} on SoundCloud with {formatPlays(cyberMondayTrack.plays)} plays. Streamable above in the Full Catalog.
              </p>
            </div>
            <div className="mt-6">
              <a
                href={`https://soundcloud.com/justcallme_detroit/${cyberMondayTrack.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F2CA50] hover:underline underline-offset-4"
              >
                <span>Open on SoundCloud</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="gsap-stagger-item card-gold-hover border border-white/15 bg-[#1B1A1F] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#A4A0A8]">
                Upcoming Project · Coming Soon
              </p>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
                Party Mixtape
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#A4A0A8]">
                Upcoming tape built for club play and heavy 808 systems. Coming soon via No Walls Records.
              </p>
            </div>
            <p className="mt-6 font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
              Status: Coming Soon
            </p>
          </article>
        </div>
      </section>

      {/* 6. LISTEN EVERYWHERE */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-b border-white/10">
        <PlatformStrip />
      </section>

      {/* 7. VIDEOS — 6 verified videos with real view counts + 76 total note */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="gsap-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
              YouTube · @JustCallMeDetroit
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA]">
              <SplitText text="Videos" mode="words" />
            </h2>
            <p className="mt-2 text-sm text-[#A4A0A8]">
              Selected uploads from the official channel — {ARTIST_INFO.totalYouTubeVideos} videos total on YouTube.
            </p>
          </div>

          <a
            href={ARTIST_INFO.youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F2CA50] hover:underline underline-offset-4 whitespace-nowrap"
          >
            <span>Visit Channel ({ARTIST_INFO.totalYouTubeVideos} Videos)</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="gsap-stagger-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {YOUTUBE_VIDEOS.map((video) => (
            <a
              key={video.title}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="gsap-stagger-item card-gold-hover group border border-white/10 bg-[#1B1A1F] p-5 flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <h3 className="font-display text-lg font-bold text-[#F4F1EA] group-hover:text-[#F2CA50] transition-colors truncate">
                  {video.title}
                </h3>
                <p className="mt-1.5 font-mono text-xs text-[#A4A0A8] tabular-nums">
                  {video.views} views · Watch on YouTube
                </p>
              </div>
              <span className="w-10 h-10 shrink-0 border border-[#F2CA50]/40 flex items-center justify-center text-[#F2CA50] group-hover:bg-[#F2CA50] group-hover:text-[#141316] transition-colors">
                <Play className="w-4 h-4" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
