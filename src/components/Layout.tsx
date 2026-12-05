import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { ARTIST_INFO, PLATFORM_LINKS } from '../data/artistData';
import { PlatformGlyph } from './PlatformIcons';
import { MarqueeTicker } from './MarqueeTicker';
import { useGsapAnimations } from '../hooks/useGsapAnimations';

interface LayoutProps {
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/music', label: 'Music' },
  { to: '/about', label: 'About' },
  { to: '/connect', label: 'Connect' },
];

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const mainRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  useGsapAnimations(mainRef, location.pathname);

  return (
    <div className="min-h-screen flex flex-col bg-[#141316] text-[#F4F1EA] overflow-x-clip">
      {/* Sticky Top Navigation Bar (<= 64px height on mobile to obey 15% sticky cap) */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#141316]/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <Link
            to="/"
            className="font-display text-base sm:text-lg font-bold tracking-wider text-[#F2CA50] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2CA50]"
          >
            {ARTIST_INFO.displayTitle}
          </Link>

          {/* Zone 2: 4 clean single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-bold tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F2CA50] ${
                    isActive
                      ? 'text-[#F2CA50] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#F2CA50]'
                      : 'text-[#F4F1EA]/80 hover:text-[#F2CA50]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 primary action on desktop, hamburger button below 768px */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={ARTIST_INFO.clapBack.youtubeWatchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#F2CA50] text-[#141316] transition-colors duration-200 hover:bg-[#f7d875] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2CA50]"
            >
              Listen Now
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-white/15 text-[#F2CA50] hover:border-[#F2CA50]/50 transition-colors focus-visible:outline-2 focus-visible:outline-[#F2CA50]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="md:hidden border-t border-white/10 bg-[#141316] px-4 py-4 space-y-2"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block px-3 py-3 text-base font-bold tracking-wide transition-colors ${
                      isActive
                        ? 'text-[#F2CA50] bg-[#1B1A1F]'
                        : 'text-[#F4F1EA] hover:text-[#F2CA50] hover:bg-[#1B1A1F]/60'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="pt-2">
              <a
                href={ARTIST_INFO.clapBack.youtubeWatchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center px-5 py-3 text-sm font-bold uppercase tracking-wider bg-[#F2CA50] text-[#141316]"
              >
                Listen Now — Clap Back
              </a>
            </div>
          </div>
        )}
      </header>

      <MarqueeTicker />

      <main ref={mainRef} className="flex-1">
        <div key={location.pathname} className="gsap-page-enter">
          {children}
        </div>
      </main>

      <footer className="border-t border-white/10 bg-[#141316] mt-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
            <div>
              <Link
                to="/"
                className="font-display text-lg font-bold tracking-wider text-[#F2CA50]"
              >
                {ARTIST_INFO.displayTitle}
              </Link>
              <p className="mt-3 text-sm text-[#A4A0A8] leading-relaxed max-w-xs">
                {ARTIST_INFO.city} · Independent · {ARTIST_INFO.label}. {ARTIST_INFO.genre}.
              </p>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#F2CA50] mb-4">
                Pages
              </h3>
              <ul className="space-y-2.5 text-sm">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="text-[#F4F1EA]/80 hover:text-[#F2CA50] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs uppercase tracking-widest text-[#F2CA50] mb-4">
                Business & Bookings
              </h3>
              <a
                href={`mailto:${ARTIST_INFO.email}`}
                className="font-mono text-sm text-[#F4F1EA] hover:text-[#F2CA50] transition-colors break-all"
              >
                {ARTIST_INFO.email}
              </a>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                {PLATFORM_LINKS.map((platform) => (
                  <a
                    key={platform.id}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={platform.name}
                    title={platform.name}
                    className="text-[#F2CA50]/80 hover:text-[#F2CA50] transition-colors p-1"
                  >
                    <PlatformGlyph id={platform.id} className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A4A0A8]">
            <p>© 2026 {ARTIST_INFO.name} · {ARTIST_INFO.label}. All rights reserved.</p>
            <p className="font-mono">{ARTIST_INFO.city}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
