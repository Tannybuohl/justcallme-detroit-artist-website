import { useEffect, RefObject } from 'react';

interface ScrollTriggerInstance {
  kill: () => void;
}

interface ScrollTriggerStatic {
  refresh: (safe?: boolean) => void;
  getAll: () => ScrollTriggerInstance[];
}

interface GsapInstance {
  context: (fn: () => void, scope?: Element | null) => { revert: () => void };
  registerPlugin: (...plugins: unknown[]) => void;
  from: (targets: string | Element | Element[], vars: Record<string, unknown>) => unknown;
  to: (targets: string | Element | Element[], vars: Record<string, unknown>) => unknown;
  set: (targets: string | Element | Element[], vars: Record<string, unknown>) => unknown;
  fromTo: (
    targets: string | Element | Element[],
    fromVars: Record<string, unknown>,
    toVars: Record<string, unknown>
  ) => unknown;
}

declare global {
  interface Window {
    gsap?: GsapInstance;
    ScrollTrigger?: ScrollTriggerStatic;
  }
}

const REVEAL_SELECTOR = '.gsap-reveal, .gsap-stagger-item, .gsap-hero-stagger, .gsap-page-enter, [data-reveal]';

function forceElementsVisible(root: Element | Document) {
  const gsap = window.gsap;
  if (gsap) {
    const targets = Array.from(root.querySelectorAll(REVEAL_SELECTOR));
    if (targets.length > 0) {
      gsap.set(targets, { clearProps: 'all', opacity: 1 });
    }
    return;
  }

  const els = root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR);
  els.forEach((el) => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
}

export function useGsapAnimations(containerRef: RefObject<HTMLElement | null>, dependencyKey: string) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    // Ensure scroll starts at top on every route change
    window.scrollTo(0, 0);

    // Global safety net: force every reveal target visible within <= 2 seconds even if ScrollTrigger misfires
    const safetyTimer = window.setTimeout(() => {
      forceElementsVisible(root);
    }, 1800);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      forceElementsVisible(root);
      return () => {
        window.clearTimeout(safetyTimer);
      };
    }

    let ctx: { revert: () => void } | null = null;
    let rafId = 0;
    let postRouteTimer = 0;
    let retryInitTimer = 0;
    const imageCleanups: Array<() => void> = [];

    const setupAnimations = () => {
      const gsap = window.gsap;
      const ScrollTrigger = window.ScrollTrigger;
      if (!gsap) return false;

      if (ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
        // Clean out any stale triggers from previous routes before creating new ones
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      }

      ctx = gsap.context(() => {
        // Subtle page transition using gsap.from only (element starts visible in DOM)
        gsap.from('.gsap-page-enter', {
          opacity: 0,
          y: 12,
          duration: 0.45,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        // Hero subtle gold ambient glow pulse
        const heroGlow = root.querySelector('.gsap-hero-glow');
        if (heroGlow) {
          gsap.to(heroGlow, {
            opacity: 0.85,
            scale: 1.06,
            duration: 3.6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        }

        // Hero text stagger (above the fold)
        const heroStaggers = Array.from(root.querySelectorAll('.gsap-hero-stagger'));
        if (heroStaggers.length > 0) {
          gsap.from(heroStaggers, {
            opacity: 0,
            y: 20,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          });
        }

        // Fail-safe scroll-triggered reveals:
        // - Above-the-fold elements animate immediately without waiting for ScrollTrigger
        // - Below-the-fold elements use immediateRender: false so they are NEVER stuck at opacity: 0
        const revealEls = Array.from(root.querySelectorAll('.gsap-reveal'));
        revealEls.forEach((el) => {
          const rect = el.getBoundingClientRect();
          const inViewport = rect.top < window.innerHeight * 0.95;

          if (inViewport || !ScrollTrigger) {
            gsap.from(el, {
              opacity: 0,
              y: 20,
              duration: 0.6,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            });
          } else {
            gsap.from(el, {
              opacity: 0,
              y: 24,
              duration: 0.65,
              ease: 'power2.out',
              immediateRender: false,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                once: true,
              },
            });
          }
        });

        const grids = Array.from(root.querySelectorAll('.gsap-stagger-grid'));
        grids.forEach((grid) => {
          const children = Array.from(grid.querySelectorAll('.gsap-stagger-item'));
          if (children.length === 0) return;

          const rect = grid.getBoundingClientRect();
          const inViewport = rect.top < window.innerHeight * 0.95;

          if (inViewport || !ScrollTrigger) {
            gsap.from(children, {
              opacity: 0,
              y: 18,
              duration: 0.55,
              stagger: 0.07,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            });
          } else {
            gsap.from(children, {
              opacity: 0,
              y: 22,
              duration: 0.6,
              stagger: 0.07,
              ease: 'power2.out',
              immediateRender: false,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: grid,
                start: 'top bottom',
                once: true,
              },
            });
          }
        });
      }, root);

      if (ScrollTrigger) {
        rafId = window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });

        postRouteTimer = window.setTimeout(() => {
          ScrollTrigger.refresh();
        }, 250);

        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(() => {
            ScrollTrigger.refresh();
          });
        }

        const imgs = Array.from(root.querySelectorAll('img'));
        imgs.forEach((img) => {
          if (!img.complete) {
            const onDone = () => ScrollTrigger.refresh();
            img.addEventListener('load', onDone, { once: true });
            img.addEventListener('error', onDone, { once: true });
            imageCleanups.push(() => {
              img.removeEventListener('load', onDone);
              img.removeEventListener('error', onDone);
            });
          }
        });
      }

      return true;
    };

    if (!setupAnimations()) {
      // If GSAP CDN script is still deferred/loading on initial load, retry once briefly;
      // content remains completely visible in the meantime.
      retryInitTimer = window.setTimeout(() => {
        setupAnimations();
      }, 180);
    }

    return () => {
      window.clearTimeout(safetyTimer);
      window.clearTimeout(postRouteTimer);
      window.clearTimeout(retryInitTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      imageCleanups.forEach((fn) => fn());
      if (ctx) ctx.revert();
      if (window.ScrollTrigger) {
        window.ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      }
    };
  }, [containerRef, dependencyKey]);
}
