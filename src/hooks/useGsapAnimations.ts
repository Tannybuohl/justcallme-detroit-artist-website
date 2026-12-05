import { useEffect, RefObject } from 'react';

interface GsapInstance {
  context: (fn: () => void, scope?: Element | null) => { revert: () => void };
  registerPlugin: (...plugins: unknown[]) => void;
  from: (targets: string | Element | Element[], vars: Record<string, unknown>) => unknown;
  to: (targets: string | Element | Element[], vars: Record<string, unknown>) => unknown;
  fromTo: (
    targets: string | Element | Element[],
    fromVars: Record<string, unknown>,
    toVars: Record<string, unknown>
  ) => unknown;
}

declare global {
  interface Window {
    gsap?: GsapInstance;
    ScrollTrigger?: unknown;
  }
}

export function useGsapAnimations(containerRef: RefObject<HTMLElement | null>, dependencyKey: string) {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !containerRef.current) return;

    if (ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    const ctx = gsap.context(() => {
      // Smooth page transition
      gsap.from('.gsap-page-enter', {
        opacity: 0,
        y: 16,
        duration: 0.55,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Hero subtle gold ambient glow pulse
      gsap.to('.gsap-hero-glow', {
        opacity: 0.85,
        scale: 1.06,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Hero text stagger
      gsap.from('.gsap-hero-stagger', {
        opacity: 0,
        y: 22,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Scroll-triggered reveals
      if (ScrollTrigger) {
        const revealEls = containerRef.current?.querySelectorAll('.gsap-reveal');
        revealEls?.forEach((el) => {
          gsap.from(el, {
            opacity: 0,
            y: 26,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          });
        });

        const grids = containerRef.current?.querySelectorAll('.gsap-stagger-grid');
        grids?.forEach((grid) => {
          const children = grid.querySelectorAll('.gsap-stagger-item');
          if (children.length > 0) {
            gsap.from(Array.from(children), {
              opacity: 0,
              y: 22,
              duration: 0.6,
              stagger: 0.08,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: grid,
                start: 'top 88%',
                once: true,
              },
            });
          }
        });
      }
    }, containerRef.current);

    return () => ctx.revert();
  }, [containerRef, dependencyKey]);
}
