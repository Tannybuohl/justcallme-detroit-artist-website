import { useEffect, RefObject } from 'react';

interface ScrollTriggerInstance {
  kill: () => void;
}

interface ScrollTriggerStatic {
  refresh: (safe?: boolean) => void;
  getAll: () => ScrollTriggerInstance[];
}

type GsapTarget = string | Element | Element[] | Record<string, unknown>;

interface GsapInstance {
  context: (fn: () => void, scope?: Element | null) => { revert: () => void };
  registerPlugin: (...plugins: unknown[]) => void;
  from: (targets: GsapTarget, vars: Record<string, unknown>) => unknown;
  to: (targets: GsapTarget, vars: Record<string, unknown>) => unknown;
  set: (targets: GsapTarget, vars: Record<string, unknown>) => unknown;
  fromTo: (
    targets: GsapTarget,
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

const REVEAL_SELECTOR =
  '.gsap-reveal, .gsap-stagger-item, .gsap-hero-stagger, .gsap-page-enter, .gsap-clip-reveal, .gsap-split-char, .gsap-split-word, [data-reveal]';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

function forceElementsVisible(root: Element | Document) {
  const gsap = window.gsap;
  if (gsap) {
    const targets = Array.from(root.querySelectorAll(REVEAL_SELECTOR));
    if (targets.length > 0) {
      gsap.set(targets, { clearProps: 'all', opacity: 1 });
    }
  } else {
    const els = root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR);
    els.forEach((el) => {
      el.style.opacity = '1';
      el.style.transform = 'none';
      el.style.clipPath = 'none';
    });
  }

  // Guarantee any scramble text finishes on its exact original string
  const scrambleEls = root.querySelectorAll<HTMLElement>('[data-scramble-text]');
  scrambleEls.forEach((el) => {
    const finalText = el.getAttribute('data-scramble-text');
    if (finalText) {
      el.textContent = finalText;
    }
  });

  // Guarantee any count-up metric finishes on its exact target value
  const countEls = root.querySelectorAll<HTMLElement>('[data-countup-target]');
  countEls.forEach((el) => {
    const raw = el.getAttribute('data-countup-target');
    if (!raw) return;
    const num = Number(raw);
    if (!Number.isNaN(num)) {
      el.textContent = num.toLocaleString('en-US');
    }
  });
}

function runScrambleEffect(
  gsap: GsapInstance,
  el: HTMLElement,
  useScrollTrigger: boolean,
  ScrollTrigger?: ScrollTriggerStatic
) {
  const targetText = el.getAttribute('data-scramble-text') || el.textContent || '';
  if (!targetText) return;

  const state = { progress: 0 };
  const tweenVars: Record<string, unknown> = {
    progress: 1,
    duration: 1.05,
    ease: 'power2.out',
    onUpdate: () => {
      const revealedCount = Math.floor(state.progress * targetText.length);
      let out = '';
      for (let i = 0; i < targetText.length; i++) {
        const ch = targetText[i];
        if (i < revealedCount || ch === ' ' || ch === '“' || ch === '”' || ch === ',' || ch === "'") {
          out += ch;
        } else {
          out += SCRAMBLE_CHARS[(i + Math.floor(state.progress * 30)) % SCRAMBLE_CHARS.length];
        }
      }
      el.textContent = out;
    },
    onComplete: () => {
      el.textContent = targetText;
    },
  };

  if (useScrollTrigger && ScrollTrigger) {
    tweenVars.scrollTrigger = {
      trigger: el,
      start: 'top bottom',
      once: true,
    };
  }

  gsap.to(state, tweenVars);
}

function runCountUpEffect(
  gsap: GsapInstance,
  el: HTMLElement,
  useScrollTrigger: boolean,
  ScrollTrigger?: ScrollTriggerStatic
) {
  const raw = el.getAttribute('data-countup-target');
  if (!raw) return;
  const targetNum = Number(raw);
  if (Number.isNaN(targetNum)) return;

  const counter = { value: 0 };
  const tweenVars: Record<string, unknown> = {
    value: targetNum,
    duration: 1.2,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = Math.round(counter.value).toLocaleString('en-US');
    },
    onComplete: () => {
      el.textContent = targetNum.toLocaleString('en-US');
    },
  };

  if (useScrollTrigger && ScrollTrigger) {
    tweenVars.scrollTrigger = {
      trigger: el,
      start: 'top bottom',
      once: true,
    };
  }

  gsap.to(counter, tweenVars);
}

export function useGsapAnimations(containerRef: RefObject<HTMLElement | null>, dependencyKey: string) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    // Scroll to top on every route change
    window.scrollTo(0, 0);

    // CRITICAL SAFETY NET: Force all animated elements fully visible within 1.8s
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
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      }

      ctx = gsap.context(() => {
        // Smooth page transition
        gsap.from('.gsap-page-enter', {
          opacity: 0,
          y: 12,
          duration: 0.45,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });

        // Hero gold glow & secondary ambient glow
        const heroGlow = root.querySelector('.gsap-hero-glow');
        if (heroGlow) {
          gsap.to(heroGlow, {
            opacity: 0.85,
            scale: 1.08,
            x: 18,
            duration: 3.6,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        }

        const heroGlowSecondary = root.querySelector('.gsap-hero-glow-secondary');
        if (heroGlowSecondary) {
          gsap.to(heroGlowSecondary, {
            opacity: 0.65,
            scale: 1.1,
            x: -16,
            duration: 4.4,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        }

        // Subtle floating gold particles in hero background
        const particles = Array.from(root.querySelectorAll('.gsap-gold-particle'));
        particles.forEach((p, idx) => {
          gsap.to(p, {
            y: idx % 2 === 0 ? -18 : 16,
            x: idx % 3 === 0 ? 10 : -10,
            opacity: 0.15,
            duration: 2.8 + (idx % 4) * 0.65,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: idx * 0.15,
          });
        });

        // Hero text stagger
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

        // Split-text character & word animations (hero & section headings)
        const splitContainers = Array.from(root.querySelectorAll('.gsap-split-container'));
        splitContainers.forEach((container) => {
          const chars = Array.from(container.querySelectorAll('.gsap-split-char'));
          const words = Array.from(container.querySelectorAll('.gsap-split-word'));
          const targets = chars.length > 0 ? chars : words;
          if (targets.length === 0) return;

          const rect = container.getBoundingClientRect();
          const inViewport = rect.top < window.innerHeight * 0.95;

          const baseVars: Record<string, unknown> = {
            opacity: 0,
            y: chars.length > 0 ? 16 : 18,
            duration: chars.length > 0 ? 0.45 : 0.55,
            stagger: chars.length > 0 ? 0.032 : 0.055,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          };

          if (inViewport || !ScrollTrigger) {
            gsap.from(targets, baseVars);
          } else {
            gsap.from(targets, {
              ...baseVars,
              immediateRender: false,
              scrollTrigger: {
                trigger: container,
                start: 'top bottom',
                once: true,
              },
            });
          }
        });

        // Scramble / typewriter reveals
        const scrambleEls = Array.from(root.querySelectorAll<HTMLElement>('[data-scramble-text]'));
        scrambleEls.forEach((el) => {
          const rect = el.getBoundingClientRect();
          const inViewport = rect.top < window.innerHeight * 0.95;
          runScrambleEffect(gsap, el, !inViewport, ScrollTrigger);
        });

        // Fail-safe scroll-triggered section reveals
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

        // Clip-path artwork / media reveals
        const clipEls = Array.from(root.querySelectorAll('.gsap-clip-reveal'));
        clipEls.forEach((el) => {
          const rect = el.getBoundingClientRect();
          const inViewport = rect.top < window.innerHeight * 0.95;

          if (inViewport || !ScrollTrigger) {
            gsap.from(el, {
              opacity: 0,
              scale: 0.97,
              clipPath: 'inset(0% 0% 10% 0%)',
              duration: 0.7,
              ease: 'power3.out',
              clearProps: 'all',
            });
          } else {
            gsap.from(el, {
              opacity: 0,
              scale: 0.97,
              clipPath: 'inset(0% 0% 10% 0%)',
              duration: 0.75,
              ease: 'power3.out',
              immediateRender: false,
              clearProps: 'all',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                once: true,
              },
            });
          }
        });

        // Staggered grids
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
              stagger: 0.06,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            });
          } else {
            gsap.from(children, {
              opacity: 0,
              y: 22,
              duration: 0.6,
              stagger: 0.06,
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

        // Scroll parallax on hero background & section imagery
        if (ScrollTrigger) {
          const parallaxEls = Array.from(root.querySelectorAll<HTMLElement>('[data-parallax-y]'));
          parallaxEls.forEach((el) => {
            const delta = Number(el.getAttribute('data-parallax-y') || '30');
            if (Number.isNaN(delta)) return;
            gsap.to(el, {
              y: delta,
              ease: 'none',
              scrollTrigger: {
                trigger: el.closest('section') || el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            });
          });
        }

        // Count-up stat numbers on About page
        const countEls = Array.from(root.querySelectorAll<HTMLElement>('[data-countup-target]'));
        countEls.forEach((el) => {
          const rect = el.getBoundingClientRect();
          const inViewport = rect.top < window.innerHeight * 0.95;
          runCountUpEffect(gsap, el, !inViewport, ScrollTrigger);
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
