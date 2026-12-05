import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Disc3, ExternalLink } from 'lucide-react';
import {
  ARTIST_INFO,
  ARTWORK,
  LATEST_SIX_TRACKS,
  MOST_PLAYED_TRACKS,
} from '../data/artistData';
import { CountdownTimer } from '../components/CountdownTimer';
import { SoundCloudEmbed } from '../components/SoundCloudEmbed';
import { PlatformStrip } from '../components/PlatformStrip';
import { ResilientImage } from '../components/ResilientImage';
import { HeroParticles } from '../components/HeroParticles';
import { SplitText } from '../components/AnimatedText';

export const HomePage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubscribed(true);
  };

  return (
    <div>
      {/* 1. HERO — Clap Back front and center, OUT NOW badge, YouTube Short embed & link, Detroit skyline, Clap Back artwork */}
      <section className="relative overflow-hidden border-b border-white/10">
        {/* Detroit Skyline Night Backdrop */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={ARTWORK.detroitSkyline}
            alt="Detroit Michigan skyline at night"
            referrerPolicy="no-referrer"
            data-parallax-y="44"
            className="w-full h-[112%] -top-[6%] relative object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#141316]/85 via-[#141316]/75 to-[#141316]" />
          <HeroParticles />
        </div>

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Typographic Hero Column */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="gsap-hero-stagger flex flex-wrap items-center gap-3 mb-5">
                  <span className="inline-block bg-[#B1031E] text-[#F4F1EA] font-mono text-xs font-bold tracking-[0.2em] uppercase px-3 py-1">
                    OUT NOW
                  </span>
                  <span className="font-mono text-xs tracking-wider uppercase text-[#A4A0A8]">
                    {ARTIST_INFO.city} · {ARTIST_INFO.label}
                  </span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F2CA50] leading-[1.08]">
                  <SplitText text="Clap Back" mode="chars" />
                </h1>

                <p className="gsap-hero-stagger mt-4 font-display text-lg sm:text-xl text-[#F4F1EA]">
                  {ARTIST_INFO.clapBack.fullTitle}
                </p>

                <p className="gsap-hero-stagger mt-4 text-base text-[#A4A0A8] leading-relaxed max-w-xl">
                  {ARTIST_INFO.genre}. Heavy 808s and soul-trap cadence straight out of Detroit, Michigan.
                </p>

                <div className="gsap-hero-stagger mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={ARTIST_INFO.clapBack.youtubeWatchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#F2CA50] text-[#141316] font-sans text-sm font-bold uppercase tracking-wider transition-all duration-200 hover:bg-[#f7d875] hover:-translate-y-0.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2CA50]"
                  >
                    <span>Listen Now</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <Link
                    to="/music"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#F2CA50]/40 text-[#F2CA50] font-sans text-sm font-bold uppercase tracking-wider transition-colors duration-200 hover:border-[#F2CA50] hover:bg-[#F2CA50]/10 whitespace-nowrap"
                  >
                    <span>Full Catalog</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Clap Back Single Cover Spotlight */}
              <div className="gsap-hero-stagger group mt-10 pt-8 border-t border-white/10 flex items-center gap-5">
                <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 border border-[#F2CA50]/40 overflow-hidden">
                  <ResilientImage
                    src={ARTWORK.clapBack}
                    alt="Clap Back single cover artwork with Detroit skyline at night, gold chain, and gold serif lettering"
                    title="CLAP BACK"
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                    containerClassName="w-full h-full bg-[#1B1A1F]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
                    Featured New Single
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-[#F4F1EA]">
                    Clap Back
                  </p>
                  <p className="mt-1 text-sm text-[#A4A0A8]">
                    Official Release · YouTube Shorts &amp; Video
                  </p>
                </div>
              </div>
            </div>

            {/* Right Visual & Embedded YouTube Short Player */}
            <div className="lg:col-span-6 flex flex-col justify-between border border-[#F2CA50]/25 bg-[#1B1A1F]/90 p-4 sm:p-6">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
                    Official Video Player
                  </p>
                  <h2 className="font-display text-lg font-bold text-[#F4F1EA] mt-0.5">
                    Clap Back — JustCallMe_Detroit
                  </h2>
                </div>
                <span className="font-mono text-xs text-[#A4A0A8] shrink-0">
                  No Walls Records
                </span>
              </div>

              <div className="relative w-full aspect-[9/16] max-h-[460px] mx-auto overflow-hidden border border-white/10 bg-[#141316]">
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
        </div>
      </section>

      {/* 2. ALBUM ROLLOUT — NOW THEY SEEING ME, Live Countdown, 13 songs, In The Clouds preview */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-white/10">
        <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <div
              data-parallax-y="-20"
              className="gsap-clip-reveal group card-gold-hover border border-[#F2CA50]/35 bg-[#1B1A1F] p-3 h-full flex items-center overflow-hidden"
            >
              <ResilientImage
                src={ARTWORK.nowTheySeeingMe}
                alt="NOW THEY SEEING ME album cover — gold chain bent into an open eye with Detroit skyline inside the iris and red lightning"
                title="NOW THEY SEEING ME"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                containerClassName="w-full aspect-square bg-[#141316]"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
                <span>Debut Album Rollout</span>
                <span aria-hidden="true">·</span>
                <span>{ARTIST_INFO.debutAlbum.trackCount} Songs</span>
                <span aria-hidden="true">·</span>
                <span>{ARTIST_INFO.debutAlbum.label}</span>
              </div>

              <h2
                data-scramble-text={ARTIST_INFO.debutAlbum.title}
                className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F4F1EA] leading-tight"
              >
                {ARTIST_INFO.debutAlbum.title}
              </h2>

              <p className="mt-3 font-mono text-sm sm:text-base text-[#F2CA50]">
                Dropping {ARTIST_INFO.debutAlbum.releaseDateLabel}
              </p>

              <div className="mt-6">
                <CountdownTimer />
              </div>
            </div>

            {/* Unreleased Album Track Preview Card — In The Clouds (NO player) */}
            <div className="border border-white/15 bg-[#1B1A1F] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 border border-[#F2CA50]/30">
                <ResilientImage
                  src={ARTWORK.inTheClouds}
                  alt="In The Clouds unreleased track preview artwork"
                  title="In The Clouds"
                  containerClassName="w-full h-full bg-[#141316]"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
                  <span>Unreleased Album Preview</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#A4A0A8]">Track Preview Only</span>
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-[#F4F1EA]">
                  {ARTIST_INFO.debutAlbum.unreleasedPreview.title}
                </h3>
                <p className="mt-1 text-sm text-[#A4A0A8]">
                  Featured on the upcoming 13-song debut album NOW THEY SEEING ME — arriving December 24, 2026.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LATEST TRACKS — 6 newest with dates/plays and inline SoundCloud embeds */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-white/10">
        <div className="gsap-reveal flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
              Fresh From SoundCloud
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA]">
              <SplitText text="Latest Tracks" mode="words" />
            </h2>
          </div>
          <Link
            to="/music"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F2CA50] hover:underline underline-offset-4 whitespace-nowrap"
          >
            <span>View All 23 Tracks</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="gsap-stagger-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LATEST_SIX_TRACKS.map((track) => (
            <SoundCloudEmbed key={track.slug} track={track} compact />
          ))}
        </div>
      </section>

      {/* 4. STORY TEASER — verified trenches quote + link to About */}
      <section className="border-b border-white/10 bg-[#1B1A1F]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
                Detroit, Michigan · {ARTIST_INFO.label}
              </p>
              <blockquote
                data-scramble-text={`“${ARTIST_INFO.quotes[0]}”`}
                className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#F4F1EA] leading-snug"
              >
                “{ARTIST_INFO.quotes[0]}”
              </blockquote>
              <p className="mt-4 text-base text-[#A4A0A8] leading-relaxed max-w-2xl">
                Independent hip-hop, R&amp;B, Soul Trap, and Pain Music forged in Detroit. Every record carries heavy 808s and real lived history.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 border border-[#F2CA50] text-[#F2CA50] font-sans text-sm font-bold uppercase tracking-wider transition-colors duration-200 hover:bg-[#F2CA50] hover:text-[#141316] whitespace-nowrap"
              >
                <span>Read the Story</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MOST PLAYED — "New here? Start with these" */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-white/10">
        <div className="gsap-reveal mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
            Most Played Records
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA]">
            <SplitText text="New here? Start with these" mode="words" />
          </h2>
        </div>

        <div className="gsap-stagger-grid grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOST_PLAYED_TRACKS.map((track) => (
            <SoundCloudEmbed key={track.slug} track={track} />
          ))}
        </div>
      </section>

      {/* 6. LISTEN EVERYWHERE — platform strip with real gold logos */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-b border-white/10">
        <PlatformStrip />
      </section>

      {/* 7. JOIN THE LIST — email + gold NOTIFY ME button (unwired, thank-you state on submit) */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="gsap-reveal border border-[#F2CA50]/30 bg-[#1B1A1F] p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
                <Disc3 className="w-4 h-4" aria-hidden="true" />
                <span>Release Alert</span>
              </div>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
                <SplitText text="Get notified the second NOW THEY SEEING ME drops" mode="words" />
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#A4A0A8]">
                December 24, 2026 · 13 songs · No Walls Records.
              </p>
            </div>

            <div className="lg:col-span-6">
              {subscribed ? (
                <div className="border border-[#F2CA50]/45 bg-[#141316] p-5 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#F2CA50] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-display text-base font-bold text-[#F2CA50]">
                      You are on the list.
                    </p>
                    <p className="mt-1 text-sm text-[#A4A0A8]">
                      Thank you for tapping in with JustCallMe_Detroit. Watch for NOW THEY SEEING ME on December 24, 2026.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} noValidate className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <label htmlFor="notify-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="notify-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      required
                      className="flex-1 min-w-0 bg-[#141316] border border-white/20 px-4 py-3.5 text-sm text-[#F4F1EA] placeholder:text-[#A4A0A8]/70 focus:outline-none focus:border-[#F2CA50]"
                    />
                    <button
                      type="submit"
                      className="px-7 py-3.5 bg-[#F2CA50] text-[#141316] font-sans text-sm font-bold uppercase tracking-wider transition-colors duration-200 hover:bg-[#f7d875] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      NOTIFY ME
                    </button>
                  </div>
                  {emailError && (
                    <p className="text-xs font-mono text-[#F2CA50]" role="alert">
                      {emailError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
