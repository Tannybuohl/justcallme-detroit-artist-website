import React from 'react';

const PARTICLES = [
  { left: '8%', top: '22%', size: 3, opacity: 0.45 },
  { left: '16%', top: '68%', size: 2, opacity: 0.35 },
  { left: '28%', top: '34%', size: 4, opacity: 0.4 },
  { left: '42%', top: '76%', size: 2.5, opacity: 0.3 },
  { left: '54%', top: '18%', size: 3, opacity: 0.5 },
  { left: '66%', top: '58%', size: 3.5, opacity: 0.35 },
  { left: '78%', top: '28%', size: 2, opacity: 0.45 },
  { left: '88%', top: '72%', size: 4, opacity: 0.35 },
  { left: '92%', top: '42%', size: 2.5, opacity: 0.4 },
  { left: '35%', top: '14%', size: 2, opacity: 0.35 },
];

export const HeroParticles: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <div
        className="gsap-hero-glow absolute -top-24 left-1/3 w-[440px] h-[440px] rounded-full opacity-50 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(242,202,80,0.24) 0%, rgba(177,3,30,0.14) 55%, transparent 100%)',
        }}
      />
      <div
        className="gsap-hero-glow-secondary absolute -bottom-28 right-1/4 w-[360px] h-[360px] rounded-full opacity-35 blur-[100px]"
        style={{
          background:
            'radial-gradient(circle, rgba(242,202,80,0.18) 0%, rgba(20,19,22,0) 70%)',
        }}
      />
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="gsap-gold-particle absolute rounded-full bg-[#F2CA50]"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            boxShadow: '0 0 8px rgba(242, 202, 80, 0.55)',
          }}
        />
      ))}
    </div>
  );
};
