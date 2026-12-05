import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { ARTIST_INFO, ARTWORK, FULL_CATALOG } from '../data/artistData';
import { ResilientImage } from '../components/ResilientImage';
import { HeroParticles } from '../components/HeroParticles';
import { SplitText } from '../components/AnimatedText';

const TIMELINE_ITEMS = [
  {
    period: '2026',
    title: 'MY INTRODUCTION EP',
    detail: 'Introduced JustCallMe_Detroit’s independent sound under No Walls Records.',
  },
  {
    period: 'Sep – Dec 2026',
    title: '23-Track Catalog Run',
    detail:
      'Released flagship records including Nightmares & Dreams, Never Enough, Just for Kartier, Amazing (THE REMAKE), Love Story, and Cyber Monday Tape.',
  },
  {
    period: 'Out Now',
    title: 'Clap Back (Single)',
    detail: 'Official new single out now with YouTube Shorts release via No Walls Records.',
  },
  {
    period: 'December 24, 2026',
    title: 'NOW THEY SEEING ME (Debut Album)',
    detail: '13-song debut album featuring the unreleased preview track In The Clouds.',
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div>
      {/* 1. INTRO — Detroit's own, No Walls Records */}
      <section className="relative border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={ARTWORK.detroitSkyline}
            alt="Detroit Michigan skyline"
            referrerPolicy="no-referrer"
            data-parallax-y="40"
            className="w-full h-[112%] -top-[6%] relative object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#141316]/85 via-[#141316]/80 to-[#141316]" />
          <HeroParticles />
        </div>

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="gsap-reveal max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
              {ARTIST_INFO.city} · Independent · {ARTIST_INFO.label}
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F4F1EA]">
              <SplitText text="Detroit’s Own" mode="chars" />
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#A4A0A8] leading-relaxed">
              {ARTIST_INFO.name} is an independent hip-hop, R&amp;B, Soul Trap, and Pain Music artist from Detroit, Michigan, releasing music through {ARTIST_INFO.label}.
            </p>
          </div>
        </div>
      </section>

      {/* 2. THE STORY — trenches to dreams, verified quotes only */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-white/10">
        <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
              The Story
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA]">
              <SplitText text="From the trenches to the vision" mode="words" />
            </h2>
          </div>

          <div className="gsap-stagger-grid lg:col-span-7 space-y-6">
            <blockquote
              data-scramble-text={`“${ARTIST_INFO.quotes[0]}”`}
              className="gsap-stagger-item border border-[#F2CA50]/25 bg-[#1B1A1F] p-6 sm:p-8 font-display text-xl sm:text-2xl font-bold text-[#F2CA50] leading-snug"
            >
              “{ARTIST_INFO.quotes[0]}”
            </blockquote>
            <blockquote className="gsap-stagger-item border border-white/15 bg-[#1B1A1F] p-6 sm:p-8 font-display text-xl sm:text-2xl font-bold text-[#F4F1EA] leading-snug">
              “{ARTIST_INFO.quotes[1]}”
            </blockquote>
          </div>
        </div>
      </section>

      {/* 3. THE SOUND — club play, heavy 808s, pain music / soul trap */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-b border-white/10">
        <div className="gsap-stagger-grid grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="gsap-stagger-item card-gold-hover border border-white/15 bg-[#1B1A1F] p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
              01. Soul Trap &amp; Pain Music
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold text-[#F4F1EA]">
              Unfiltered Truth
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#A4A0A8] leading-relaxed">
              Blending hip-hop, R&amp;B melody, Soul Trap, and Pain Music on records like Never Enough and Nightmares &amp; Dreams.
            </p>
          </div>

          <div className="gsap-stagger-item card-gold-hover border border-white/15 bg-[#1B1A1F] p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
              02. Heavy 808s
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold text-[#F4F1EA]">
              Low-End Weight
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#A4A0A8] leading-relaxed">
              Engineered around hard-hitting, heavy 808 drums that cut cleanly through car systems and late-night rooms.
            </p>
          </div>

          <div className="gsap-stagger-item card-gold-hover border border-white/15 bg-[#1B1A1F] p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
              03. Club Play
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold text-[#F4F1EA]">
              Built for the Floor
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#A4A0A8] leading-relaxed">
              High-energy cuts built for club play alongside records like Clap Back and Make That Ass Clap.
            </p>
          </div>
        </div>
      </section>

      {/* 4. JOURNEY TIMELINE */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-white/10">
        <div className="gsap-reveal mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
            Milestones
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA]">
            <SplitText text="Journey Timeline" mode="words" />
          </h2>
        </div>

        <div className="gsap-stagger-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TIMELINE_ITEMS.map((item) => (
            <div
              key={item.title}
              className="gsap-stagger-item card-gold-hover border border-white/15 bg-[#1B1A1F] p-6 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
                  {item.period}
                </p>
                <h3 className="mt-3 font-display text-xl font-bold text-[#F4F1EA]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-[#A4A0A8] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FOR DJs */}
      <section className="border-b border-white/10 bg-[#1B1A1F]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
                For DJs &amp; Selectors
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA]">
                <SplitText text="Spin the records. Tell us how the room moves." mode="words" />
              </h2>
              <p className="mt-3 text-base text-[#A4A0A8] leading-relaxed max-w-2xl">
                DJs playing JustCallMe_Detroit in the club or on mixshows are encouraged to run his records and reach out directly with how the crowd reacts.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
              <a
                href={`mailto:${ARTIST_INFO.email}?subject=DJ%20Feedback%20%2F%20Booking`}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#F2CA50] text-[#141316] text-sm font-bold uppercase tracking-wider hover:bg-[#f7d875] transition-colors whitespace-nowrap"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Email Business</span>
              </a>
              <Link
                to="/connect"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#F2CA50]/40 text-[#F2CA50] text-sm font-bold uppercase tracking-wider hover:border-[#F2CA50] transition-colors whitespace-nowrap"
              >
                <span>DJ Booking Form</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. THE NUMBERS — verified catalog metrics only, no follower counts */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-b border-white/10">
        <div className="gsap-reveal mb-8">
          <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
            Verified Catalog Figures
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F4F1EA]">
            <SplitText text="The Numbers" mode="words" />
          </h2>
        </div>

        <div className="gsap-stagger-grid grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="gsap-stagger-item card-gold-hover border border-white/15 bg-[#1B1A1F] p-6">
            <div
              data-countup-target={FULL_CATALOG.length}
              className="font-mono tabular-nums text-3xl sm:text-4xl font-bold text-[#F2CA50]"
            >
              {FULL_CATALOG.length}
            </div>
            <div className="mt-2 text-sm text-[#A4A0A8]">
              Catalog Tracks on SoundCloud
            </div>
          </div>

          <div className="gsap-stagger-item card-gold-hover border border-white/15 bg-[#1B1A1F] p-6">
            <div
              data-countup-target="2211"
              className="font-mono tabular-nums text-3xl sm:text-4xl font-bold text-[#F2CA50]"
            >
              2,211
            </div>
            <div className="mt-2 text-sm text-[#A4A0A8]">
              Top Track Plays (Amazing)
            </div>
          </div>

          <div className="gsap-stagger-item card-gold-hover border border-white/15 bg-[#1B1A1F] p-6">
            <div
              data-countup-target={ARTIST_INFO.totalYouTubeVideos}
              className="font-mono tabular-nums text-3xl sm:text-4xl font-bold text-[#F2CA50]"
            >
              {ARTIST_INFO.totalYouTubeVideos}
            </div>
            <div className="mt-2 text-sm text-[#A4A0A8]">
              Videos on YouTube
            </div>
          </div>

          <div className="gsap-stagger-item card-gold-hover border border-white/15 bg-[#1B1A1F] p-6">
            <div
              data-countup-target={ARTIST_INFO.debutAlbum.trackCount}
              className="font-mono tabular-nums text-3xl sm:text-4xl font-bold text-[#F2CA50]"
            >
              {ARTIST_INFO.debutAlbum.trackCount}
            </div>
            <div className="mt-2 text-sm text-[#A4A0A8]">
              Songs on Debut Album
            </div>
          </div>
        </div>
      </section>

      {/* 7. PRESS — album art, one-paragraph verified bio, press contact */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border border-[#F2CA50]/25 bg-[#1B1A1F] p-6 sm:p-10">
          <div data-parallax-y="-16" className="gsap-clip-reveal lg:col-span-5 grid grid-cols-2 gap-4">
            <div className="group overflow-hidden">
              <ResilientImage
                src={ARTWORK.nowTheySeeingMe}
                alt="NOW THEY SEEING ME official album artwork"
                title="NOW THEY SEEING ME"
                className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                containerClassName="aspect-square border border-white/15 bg-[#141316]"
              />
            </div>
            <div className="group overflow-hidden">
              <ResilientImage
                src={ARTWORK.clapBack}
                alt="Clap Back official single artwork"
                title="CLAP BACK"
                className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                containerClassName="aspect-square border border-white/15 bg-[#141316]"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
              Press &amp; Media Kit
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F4F1EA]">
              Official Biography
            </h2>
            <p className="mt-4 text-base text-[#A4A0A8] leading-relaxed">
              JustCallMe_Detroit is an independent hip-hop, R&amp;B, Soul Trap, and Pain Music artist from Detroit, Michigan, signed to No Walls Records. Following his 2026 EP MY INTRODUCTION and a 23-track SoundCloud catalog anchored by flagship singles Nightmares &amp; Dreams (1,800+ plays) and Never Enough (1,300+ plays), his new single Clap Back is out now ahead of his 13-song debut album NOW THEY SEEING ME, arriving December 24, 2026.
            </p>

            <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-[#A4A0A8]">
                  Press &amp; Business Inquiries
                </p>
                <a
                  href={`mailto:${ARTIST_INFO.email}`}
                  className="mt-1 inline-block font-mono text-base text-[#F2CA50] hover:underline underline-offset-4 break-all"
                >
                  {ARTIST_INFO.email}
                </a>
              </div>
              <Link
                to="/connect"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#F2CA50] text-[#141316] text-xs font-bold uppercase tracking-wider hover:bg-[#f7d875] transition-colors whitespace-nowrap"
              >
                <span>Open Connect Page</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
