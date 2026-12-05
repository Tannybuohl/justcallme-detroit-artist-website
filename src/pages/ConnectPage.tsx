import React, { useState } from 'react';
import { Check, CheckCircle2, Copy, ExternalLink, Mail } from 'lucide-react';
import { ARTIST_INFO, PLATFORM_LINKS } from '../data/artistData';
import { PlatformGlyph } from '../components/PlatformIcons';
import { SplitText } from '../components/AnimatedText';

type TopicOption = 'show' | 'feature' | 'collab' | 'DJ booking';

export const ConnectPage: React.FC = () => {
  const streamingLinks = PLATFORM_LINKS.filter((p) => p.category === 'streaming');
  const socialLinks = PLATFORM_LINKS.filter((p) => p.category === 'social');

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [topic, setTopic] = useState<TopicOption>('show');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ARTIST_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError('Please enter your name and message before submitting.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div>
      {/* 1. HEADING — Tap in with Detroit */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-b border-white/10">
        <div className="gsap-reveal max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
            {ARTIST_INFO.name} · {ARTIST_INFO.label}
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-[#F4F1EA]">
            <SplitText text="Tap in with Detroit" mode="chars" />
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#A4A0A8] leading-relaxed">
            Official streaming destinations, social channels, and direct business inquiries for shows, features, collaborations, and DJ bookings.
          </p>
        </div>
      </section>

      {/* 2. STREAMING CARDS — SoundCloud, YouTube, Bandcamp, Apple Music, Spotify */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-b border-white/10">
        <div className="gsap-reveal mb-8">
          <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
            Official Streaming
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#F4F1EA]">
            <SplitText text="Streaming Platforms" mode="words" />
          </h2>
        </div>

        <div className="gsap-stagger-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {streamingLinks.map((platform) => (
            <a
              key={platform.id}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="gsap-stagger-item card-gold-hover group border border-white/15 bg-[#1B1A1F] p-6 flex flex-col justify-between gap-6"
            >
              <div className="flex items-center justify-between">
                <PlatformGlyph
                  id={platform.id}
                  className="w-7 h-7 text-[#F2CA50] transition-transform duration-200 group-hover:scale-110"
                />
                <ExternalLink
                  className="w-4 h-4 text-[#A4A0A8] group-hover:text-[#F2CA50] transition-colors"
                  aria-hidden="true"
                />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#F4F1EA]">
                  {platform.name}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#F2CA50]">
                  Listen Official
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 3. SOCIALS — Facebook, Instagram */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-b border-white/10">
        <div className="gsap-reveal mb-8">
          <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
            Follow Direct
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#F4F1EA]">
            <SplitText text="Social Channels" mode="words" />
          </h2>
        </div>

        <div className="gsap-stagger-grid grid grid-cols-1 md:grid-cols-2 gap-6">
          {socialLinks.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="gsap-stagger-item card-gold-hover group border border-white/15 bg-[#1B1A1F] p-6 sm:p-8 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 min-w-0">
                <PlatformGlyph
                  id={social.id}
                  className="w-8 h-8 text-[#F2CA50] shrink-0 transition-transform duration-200 group-hover:scale-110"
                />
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-bold text-[#F4F1EA]">
                    {social.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs sm:text-sm text-[#A4A0A8] truncate">
                    {social.handle ? social.handle : 'justcallmedetroitofficial'}
                  </p>
                </div>
              </div>
              <ExternalLink
                className="w-5 h-5 text-[#F2CA50] shrink-0 group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </section>

      {/* 4 & 5. BUSINESS / BOOKINGS + CONTACT FORM */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-b border-white/10">
        <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* 4. Business / Bookings */}
          <div className="lg:col-span-5 flex flex-col justify-between border border-[#F2CA50]/30 bg-[#1B1A1F] p-6 sm:p-8">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
                Direct Inquiries
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#F4F1EA]">
                Business &amp; Bookings
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#A4A0A8] leading-relaxed">
                For show bookings, features, studio collaborations, press requests, and DJ record servicing, write directly to management.
              </p>

              <div className="mt-6 border border-white/10 bg-[#141316] p-4">
                <p className="font-mono text-xs uppercase tracking-widest text-[#A4A0A8]">
                  Business Email
                </p>
                <a
                  href={`mailto:${ARTIST_INFO.email}`}
                  className="mt-1.5 inline-flex items-center gap-2 font-mono text-sm sm:text-base text-[#F2CA50] hover:underline underline-offset-4 break-all"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{ARTIST_INFO.email}</span>
                </a>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#F2CA50]/45 text-[#F2CA50] font-mono text-xs uppercase tracking-wider hover:bg-[#F2CA50]/10 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Business Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 5. Contact Form (unwired form design only, thank-you state on submit) */}
          <div className="lg:col-span-7 border border-white/15 bg-[#1B1A1F] p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#F2CA50]">
              Send a Note
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#F4F1EA]">
              Contact Form
            </h2>

            {submitted ? (
              <div className="mt-6 border border-[#F2CA50]/45 bg-[#141316] p-6 flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-[#F2CA50] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-bold text-[#F2CA50]">
                    Thank you for reaching out, {name}.
                  </h3>
                  <p className="mt-2 text-sm text-[#A4A0A8] leading-relaxed">
                    Your inquiry regarding <span className="text-[#F4F1EA] font-bold">{topic}</span> has been noted. For immediate confirmation, you can also email{' '}
                    <a href={`mailto:${ARTIST_INFO.email}`} className="text-[#F2CA50] underline underline-offset-4">
                      {ARTIST_INFO.email}
                    </a>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setMessage('');
                    }}
                    className="mt-5 px-5 py-2.5 border border-white/20 text-xs font-mono uppercase tracking-wider text-[#F4F1EA] hover:border-[#F2CA50] transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-wider text-[#A4A0A8] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name or organization"
                      required
                      className="w-full bg-[#141316] border border-white/20 px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-[#A4A0A8]/60 focus:outline-none focus:border-[#F2CA50]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block font-mono text-xs uppercase tracking-wider text-[#A4A0A8] mb-2"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value as TopicOption)}
                      className="w-full bg-[#141316] border border-white/20 px-4 py-3 text-sm text-[#F4F1EA] focus:outline-none focus:border-[#F2CA50]"
                    >
                      <option value="show">Show</option>
                      <option value="feature">Feature</option>
                      <option value="collab">Collab</option>
                      <option value="DJ booking">DJ booking</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-wider text-[#A4A0A8] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share dates, details, or track information..."
                    required
                    className="w-full bg-[#141316] border border-white/20 px-4 py-3 text-sm text-[#F4F1EA] placeholder:text-[#A4A0A8]/60 focus:outline-none focus:border-[#F2CA50]"
                  />
                </div>

                {error && (
                  <p className="text-xs font-mono text-[#F2CA50]" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="px-7 py-3.5 bg-[#F2CA50] text-[#141316] font-sans text-sm font-bold uppercase tracking-wider hover:bg-[#f7d875] transition-colors cursor-pointer"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 6. LABEL BLOCK — No Walls Records, Detroit, MI, copyright 2026 */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14">
        <div className="gsap-reveal border border-white/10 bg-[#1B1A1F] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-xl font-bold text-[#F2CA50]">
              {ARTIST_INFO.label}
            </p>
            <p className="mt-1 text-sm text-[#A4A0A8]">
              Detroit, MI · Independent Artist Roster
            </p>
          </div>
          <p className="font-mono text-xs text-[#A4A0A8]">
            © 2026 {ARTIST_INFO.name} · {ARTIST_INFO.label}
          </p>
        </div>
      </section>
    </div>
  );
};
