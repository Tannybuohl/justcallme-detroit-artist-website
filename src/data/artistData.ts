export interface TrackItem {
  title: string;
  slug: string;
  date: string;
  plays: number;
  note?: string;
}

export interface VideoItem {
  title: string;
  views: number;
  url: string;
}

export interface PlatformLink {
  id: 'soundcloud' | 'youtube' | 'bandcamp' | 'appleMusic' | 'spotify' | 'facebook' | 'instagram';
  name: string;
  url: string;
  handle?: string;
  category: 'streaming' | 'social';
}

export const ARTWORK = {
  clapBack: '/src/assets/images/clap_back_cover_1796491158120.jpg',
  nowTheySeeingMe: '/src/assets/images/now_they_seeing_me_1796491159633.jpg',
  detroitSkyline: '/src/assets/images/detroit_skyline_night_1796491161275.jpg',
  inTheClouds: '/src/assets/images/in_the_clouds_cover_1796491160680.jpg',
} as const;

export const ARTIST_INFO = {
  name: 'JustCallMe_Detroit',
  displayTitle: 'JUSTCALLME_DETROIT',
  city: 'Detroit, Michigan',
  label: 'No Walls Records',
  email: 'justcallmedetroit@gmail.com',
  genre: 'Hip-Hop / R&B / Soul Trap / Pain Music',
  quotes: [
    'we made it out the trenches tho, life had some detours',
    "Even after all the pain, the past ain't got the best of me",
  ],
  clapBack: {
    title: 'Clap Back',
    fullTitle: 'Clap Back — JustCallMe_Detroit | No Walls Records',
    youtubeWatchUrl: 'https://www.youtube.com/shorts/-44pf5Cyiso',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/-44pf5Cyiso',
    status: 'OUT NOW',
  },
  debutAlbum: {
    title: 'NOW THEY SEEING ME',
    releaseDateLabel: 'December 24, 2026',
    releaseIso: '2026-12-24T00:00:00-05:00',
    trackCount: 13,
    label: 'No Walls Records',
    unreleasedPreview: {
      title: 'In The Clouds',
      note: 'Unreleased album preview from NOW THEY SEEING ME',
    },
  },
  ep: {
    title: 'MY INTRODUCTION',
    year: '2026',
  },
  youtubeChannelUrl: 'https://www.youtube.com/@JustCallMeDetroit',
  totalYouTubeVideos: 76,
} as const;

export const PLATFORM_LINKS: PlatformLink[] = [
  {
    id: 'soundcloud',
    name: 'SoundCloud',
    url: 'https://soundcloud.com/justcallme_detroit',
    category: 'streaming',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    url: 'https://www.youtube.com/@JustCallMeDetroit',
    category: 'streaming',
  },
  {
    id: 'bandcamp',
    name: 'Bandcamp',
    url: 'https://justcallmedetroit.bandcamp.com/',
    category: 'streaming',
  },
  {
    id: 'appleMusic',
    name: 'Apple Music',
    url: 'https://music.apple.com/us/artist/justcallme-detroit/6835049099',
    category: 'streaming',
  },
  {
    id: 'spotify',
    name: 'Spotify',
    url: 'https://open.spotify.com/artist/09axQhGeIjunhtBmGrE1x3',
    category: 'streaming',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    url: 'https://www.facebook.com/justcallmedetroitofficial',
    category: 'social',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com/justcallme_detroit',
    handle: '@justcallme_detroit',
    category: 'social',
  },
];

export const FULL_CATALOG: TrackItem[] = [
  { title: 'Cyber Monday Tape', slug: 'cyber-monday-tape', date: '2 Dec 2026', plays: 141 },
  { title: 'Untitled (PRESS PLAY)', slug: 'untitled', date: '18 Nov 2026', plays: 1649 },
  { title: 'i made a way', slug: 'i-made-a-way', date: '15 Nov 2026', plays: 139 },
  { title: 'COMING UP', slug: 'coming-up', date: '15 Nov 2026', plays: 137 },
  { title: 'Grind Different', slug: 'grind-different', date: '15 Nov 2026', plays: 127 },
  { title: '1 of 1', slug: '1-of-1', date: '15 Nov 2026', plays: 140 },
  { title: 'Get Back Up', slug: 'get_backup', date: '10 Nov 2026', plays: 1014 },
  { title: 'Super 8', slug: 'super-8', date: '10 Nov 2026', plays: 140 },
  { title: 'Lonely Road', slug: 'lonely-road', date: '8 Nov 2026', plays: 1055 },
  { title: 'Love Story', slug: 'love-story', date: '6 Nov 2026', plays: 1916 },
  { title: 'Therapy', slug: 'no-time-holder', date: '5 Nov 2026', plays: 208 },
  { title: 'So cold', slug: 'so-cold', date: '4 Nov 2026', plays: 146 },
  { title: 'Let me explain', slug: 'let-me-explain', date: '4 Nov 2026', plays: 159 },
  { title: 'Make That Ass Clap', slug: 'make-that-ass-clap', date: '30 Oct 2026', plays: 0 },
  { title: 'Fastest Route to the Cash', slug: 'fastest-route-to-the-cash', date: '27 Oct 2026', plays: 0 },
  { title: 'My Lane', slug: 'my-lane', date: '27 Oct 2026', plays: 0 },
  { title: 'We Outsidde', slug: 'we-outsidde', date: '26 Oct 2026', plays: 0 },
  { title: 'Amazing (THE REMAKE)', slug: 'amazing-the-remake', date: '26 Oct 2026', plays: 2211 },
  { title: 'Just for Kartier', slug: 'just-for-kartier', date: '26 Sep 2026', plays: 2160 },
  { title: 'Letter To My Queen', slug: 'letter-to-my-queen-4', date: '15 Sep 2026', plays: 223 },
  { title: 'All We Been Through', slug: 'all-we-been-through-1', date: '15 Sep 2026', plays: 1624 },
  { title: 'Never Enough', slug: 'never-enough-5', date: '15 Sep 2026', plays: 1530, note: 'The Pain Record' },
  { title: 'Nightmares & Dreams', slug: 'nightmares-dreams-6', date: '15 Sep 2026', plays: 1964, note: 'Flagship Track' },
];

export const LATEST_SIX_TRACKS = FULL_CATALOG.slice(0, 6);

export const MOST_PLAYED_TRACKS: TrackItem[] = [
  FULL_CATALOG.find((t) => t.slug === 'amazing-the-remake')!,
  FULL_CATALOG.find((t) => t.slug === 'just-for-kartier')!,
  FULL_CATALOG.find((t) => t.slug === 'nightmares-dreams-6')!,
  FULL_CATALOG.find((t) => t.slug === 'love-story')!,
];

export const YOUTUBE_VIDEOS: VideoItem[] = [
  { title: 'Make That Ass Clap', views: 51, url: 'https://www.youtube.com/@JustCallMeDetroit' },
  { title: 'Super 8', views: 27, url: 'https://www.youtube.com/@JustCallMeDetroit' },
  { title: 'Lonely Road', views: 16, url: 'https://www.youtube.com/@JustCallMeDetroit' },
  { title: 'Get Back Up', views: 14, url: 'https://www.youtube.com/@JustCallMeDetroit' },
  { title: 'Nightmares & Dreams', views: 9, url: 'https://www.youtube.com/@JustCallMeDetroit' },
  { title: 'Love Story', views: 8, url: 'https://www.youtube.com/@JustCallMeDetroit' },
];

export function getSoundCloudEmbedUrl(slug: string): string {
  return `https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/justcallme_detroit/${encodeURIComponent(
    slug
  )}&color=%23F2CA50&auto_play=false&hide_related=false&show_comments=false&show_user=true&show_reposts=false&show_teaser=true&visual=true`;
}

export function formatPlays(plays: number): string {
  return plays.toLocaleString('en-US');
}
