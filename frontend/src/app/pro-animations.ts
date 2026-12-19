import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let lenisInstance: Lenis | null = null;
let tickerCallback: ((time: number) => void) | null = null;
let parallaxBound = false;
const boundTiltCards = new WeakSet<HTMLElement>();

function isReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isFinePointerDevice(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

export function playHeroPreloader(onComplete?: () => void): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const preloader = document.querySelector<HTMLElement>('.hero-preloader');
  const preloaderLine = document.querySelector<HTMLElement>('.hero-preloader-line');
  const navbar = document.querySelector<HTMLElement>('.anim-navbar');
  const heroRevealLines = document.querySelectorAll<HTMLElement>('.hero-reveal-line');
  const heroPortrait = document.querySelector<HTMLElement>('.hero-portrait');
  const heroSides = document.querySelectorAll<HTMLElement>('.hero-side');

  if (isReducedMotion()) {
    if (preloader) preloader.style.display = 'none';
    gsap.set([navbar, heroRevealLines, heroPortrait, heroSides], {
      clearProps: 'all',
      opacity: 1
    });
    onComplete?.();
    return;
  }

  const tl = gsap.timeline({
    onComplete: () => {
      if (preloader) {
        preloader.style.display = 'none';
      }
      if (heroRevealLines.length) {
        gsap.set(heroRevealLines, { clearProps: 'transform,willChange' });
      }
      if (heroPortrait) {
        gsap.set(heroPortrait, { clearProps: 'transform,willChange' });
      }
      if (heroSides.length) {
        gsap.set(heroSides, { clearProps: 'transform,willChange' });
      }
      if (navbar) {
        gsap.set(navbar, { clearProps: 'transform,willChange' });
      }
      bindHeroParallax();
      ScrollTrigger.refresh();
      onComplete?.();
    }
  });

  if (preloader && preloaderLine) {
    gsap.set(preloader, {
      display: 'flex',
      clipPath: 'inset(0% 0% 0% 0%)'
    });
    gsap.set(preloaderLine, {
      scaleX: 0,
      scaleY: 1,
      opacity: 1
    });
  }

  if (navbar) gsap.set(navbar, { y: -20, opacity: 0 });
  if (heroRevealLines.length) gsap.set(heroRevealLines, { y: 55, opacity: 0 });
  if (heroPortrait) gsap.set(heroPortrait, { scale: 0.95, y: 20, opacity: 0 });
  if (heroSides.length) gsap.set(heroSides, { y: 24, opacity: 0 });

  if (preloader && preloaderLine) {
    tl.to(preloaderLine, {
      scaleX: 1,
      duration: 0.36,
      ease: 'power3.out'
    })
      .to(preloaderLine, {
        scaleY: 28,
        opacity: 0,
        duration: 0.38,
        ease: 'power3.inOut'
      })
      .to(
        preloader,
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.55,
          ease: 'power4.inOut'
        },
        '-=0.22'
      );
  }

  if (navbar) {
    tl.to(
      navbar,
      {
        y: 0,
        opacity: 1,
        duration: 0.55,
        ease: 'power3.out'
      },
      preloader ? '-=0.2' : 0
    );
  }

  if (heroRevealLines.length) {
    tl.to(
      heroRevealLines,
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power4.out'
      },
      '-=0.4'
    );
  }

  if (heroPortrait) {
    tl.to(
      heroPortrait,
      {
        scale: 1,
        y: 0,
        opacity: 1,
        duration: 0.95,
        ease: 'power3.out'
      },
      '-=0.7'
    );
  }

  if (heroSides.length) {
    tl.to(
      heroSides,
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out'
      },
      '-=0.65'
    );
  }
}

function bindHeroParallax(): void {
  if (parallaxBound || isReducedMotion()) return;
  const heroSection = document.querySelector<HTMLElement>('.hero-section');
  if (!heroSection) return;
  parallaxBound = true;

  const leftLine = document.querySelector<HTMLElement>('.hero-line-left');
  const rightLine = document.querySelector<HTMLElement>('.hero-line-right');
  const portraitParallax = document.querySelector<HTMLElement>('.hero-portrait-parallax');
  const portraitImg = document.querySelector<HTMLElement>('.hero-portrait');

  if (leftLine) {
    gsap.to(leftLine, {
      x: -80,
      ease: 'none',
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });
  }

  if (rightLine) {
    gsap.to(rightLine, {
      x: 80,
      ease: 'none',
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });
  }

  if (portraitParallax) {
    gsap.to(portraitParallax, {
      y: -50,
      scale: 1.06,
      ease: 'none',
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });
  }

  if (portraitImg) {
    gsap.to(portraitImg, {
      filter: 'grayscale(0%) drop-shadow(0 20px 36px rgba(0, 0, 0, 0.14))',
      ease: 'none',
      scrollTrigger: {
        trigger: heroSection,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });
  }
}

export function bindProjectCards(): void {
  if (typeof document === 'undefined') return;
  const cards = document.querySelectorAll<HTMLElement>('.card-tilt');
  const reduced = isReducedMotion();
  const finePointer = isFinePointerDevice();

  cards.forEach((card, idx) => {
    if (reduced) {
      gsap.set(card, { clipPath: 'inset(0% 0% 0% 0%)', clearProps: 'transform' });
    } else if (!card.dataset['wipeBound']) {
      card.dataset['wipeBound'] = '1';
      gsap.fromTo(
        card,
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          delay: (idx % 2) * 0.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true
          }
        }
      );
    }

    if (finePointer && !reduced && !boundTiltCards.has(card)) {
      boundTiltCards.add(card);
      const glare = card.querySelector<HTMLElement>('.card-glare');

      card.addEventListener('mousemove', (e: MouseEvent) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;

        gsap.to(card, {
          rotateY: x * 10,
          rotateX: -y * 10,
          transformPerspective: 900,
          duration: 0.35,
          ease: 'power2.out',
          overwrite: 'auto'
        });

        if (glare) {
          glare.style.setProperty('--glare-x', `${((e.clientX - r.left) / r.width) * 100}%`);
          glare.style.setProperty('--glare-y', `${((e.clientY - r.top) / r.height) * 100}%`);
        }
      });

      card.addEventListener('mouseleave', () => {
        gsap.to(card, {
          rotateY: 0,
          rotateX: 0,
          duration: 0.6,
          ease: 'elastic.out(1, 0.5)',
          overwrite: 'auto'
        });
      });
    }
  });

  ScrollTrigger.refresh();
}

export function showFloatingPreview(): void {
  if (typeof document === 'undefined' || !isFinePointerDevice() || isReducedMotion()) return;
  const preview = document.querySelector<HTMLElement>('.floating-preview');
  if (!preview) return;
  gsap.to(preview, {
    opacity: 1,
    scale: 1,
    rotate: 3,
    duration: 0.38,
    ease: 'power3.out',
    overwrite: 'auto'
  });
}

export function hideFloatingPreview(): void {
  if (typeof document === 'undefined') return;
  const preview = document.querySelector<HTMLElement>('.floating-preview');
  if (!preview) return;
  gsap.to(preview, {
    opacity: 0,
    scale: 0.85,
    rotate: -4,
    duration: 0.25,
    ease: 'power2.in',
    overwrite: 'auto'
  });
}

export function initProAnimations(onHeroComplete?: () => void): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  gsap.registerPlugin(ScrollTrigger);

  const reduced = isReducedMotion();
  const finePointer = isFinePointerDevice();
  const cleanups: Array<() => void> = [];

  // 1. Lenis Smooth Inertia Scrolling synced with ScrollTrigger
  if (!reduced) {
    try {
      lenisInstance = new Lenis({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
      });

      lenisInstance.on('scroll', ScrollTrigger.update);

      tickerCallback = (time: number) => {
        lenisInstance?.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);

      const onAnchorClick = (e: MouseEvent) => {
        const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
        if (!anchor) return;
        const hash = anchor.getAttribute('href');
        if (!hash || hash === '#') return;
        const targetEl = document.querySelector<HTMLElement>(hash);
        if (targetEl && lenisInstance) {
          e.preventDefault();
          lenisInstance.scrollTo(targetEl, { offset: 0 });
        }
      };
      document.addEventListener('click', onAnchorClick);
      cleanups.push(() => document.removeEventListener('click', onAnchorClick));
    } catch (err) {
      console.warn('Lenis smooth scroll fallback:', err);
    }
  }

  // 2. Top Scroll Progress Bar (#E05A47)
  const progressEl = document.querySelector<HTMLElement>('.scroll-progress');
  if (progressEl) {
    gsap.to(progressEl, {
      width: '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true
      }
    });
  }

  // 3. Hero Preloader Curtain + Entrance + Parallax
  playHeroPreloader(onHeroComplete);

  // 4. Project Cards Clip-Path Wipe & 3D Tilt
  bindProjectCards();

  // 5. Capability Cards (01-06) Stagger Scale + RotateX Settle
  const capabilityCards = document.querySelectorAll<HTMLElement>('.capability-card');
  if (capabilityCards.length) {
    if (reduced) {
      gsap.set(capabilityCards, { opacity: 1, clearProps: 'transform' });
    } else {
      gsap.fromTo(
        capabilityCards,
        {
          y: 60,
          opacity: 0,
          rotateX: 8,
          scale: 0.96,
          transformPerspective: 900
        },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          scale: 1,
          duration: 0.85,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,willChange',
          scrollTrigger: {
            trigger: '#skills',
            start: 'top 80%',
            once: true
          }
        }
      );
    }
  }

  // 6. General Section Scroll Reveals (Education, Experience, Services, About, Contact)
  const revealEls = document.querySelectorAll<HTMLElement>('.gs-reveal');
  if (revealEls.length) {
    if (reduced) {
      gsap.set(revealEls, { opacity: 1, clearProps: 'transform' });
    } else {
      gsap.set(revealEls, { y: 36, opacity: 0 });
      ScrollTrigger.batch(revealEls, {
        start: 'top 88%',
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: 'power3.out',
            overwrite: 'auto',
            clearProps: 'transform,willChange'
          });
        }
      });
    }
  }

  // 7. Desktop-only Magnetic Cursor, Magnetic Pill Buttons (within 20px), & Floating Preview Tracking
  if (finePointer && !reduced) {
    const dot = document.querySelector<HTMLElement>('.cursor-dot');
    const ring = document.querySelector<HTMLElement>('.cursor-ring');
    const preview = document.querySelector<HTMLElement>('.floating-preview');

    const qx = ring ? gsap.quickTo(ring, 'left', { duration: 0.28, ease: 'power3' }) : null;
    const qy = ring ? gsap.quickTo(ring, 'top', { duration: 0.28, ease: 'power3' }) : null;
    const px = preview ? gsap.quickTo(preview, 'left', { duration: 0.35, ease: 'power3' }) : null;
    const py = preview ? gsap.quickTo(preview, 'top', { duration: 0.35, ease: 'power3' }) : null;

    const pulledButtons = new WeakMap<HTMLElement, boolean>();

    const onWindowMouseMove = (e: MouseEvent) => {
      if (dot && ring) {
        dot.classList.add('is-active');
        ring.classList.add('is-active');
        gsap.set(dot, { left: e.clientX, top: e.clientY });
        qx?.(e.clientX);
        qy?.(e.clientY);

        const target = e.target as HTMLElement | null;
        if (target?.closest('.card-tilt')) {
          ring.classList.remove('is-hover');
          ring.classList.add('is-view');
          ring.textContent = 'VIEW';
        } else if (target?.closest('a, button, .anim-service-row, .anim-experience-row, [role="button"]')) {
          ring.classList.remove('is-view');
          ring.classList.add('is-hover');
          ring.textContent = '';
        } else {
          ring.classList.remove('is-view', 'is-hover');
          ring.textContent = '';
        }
      }

      // Floating preview cursor tracking (offset cleanly to avoid obscuring text)
      if (px && py && preview) {
        const clampedX = Math.min(e.clientX + 26, window.innerWidth - 170);
        const clampedY = Math.max(90, Math.min(e.clientY, window.innerHeight - 90));
        px(clampedX);
        py(clampedY);
      }

      // Magnetic pill buttons: pull toward cursor when within 20px of button bounds
      document.querySelectorAll<HTMLElement>('.btn-magnetic').forEach((btn) => {
        const r = btn.getBoundingClientRect();
        const withinZone =
          e.clientX >= r.left - 20 &&
          e.clientX <= r.right + 20 &&
          e.clientY >= r.top - 20 &&
          e.clientY <= r.bottom + 20;

        if (withinZone) {
          pulledButtons.set(btn, true);
          const rawX = (e.clientX - (r.left + r.width / 2)) * 0.25;
          const rawY = (e.clientY - (r.top + r.height / 2)) * 0.25;
          const x = Math.max(-20, Math.min(20, rawX));
          const y = Math.max(-20, Math.min(20, rawY));
          gsap.to(btn, { x, y, duration: 0.3, ease: 'power2.out', overwrite: 'auto' });
        } else if (pulledButtons.get(btn)) {
          pulledButtons.set(btn, false);
          gsap.to(btn, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.4)', overwrite: 'auto' });
        }
      });
    };

    const onDocumentMouseLeave = () => {
      dot?.classList.remove('is-active');
      ring?.classList.remove('is-active', 'is-hover', 'is-view');
      if (ring) ring.textContent = '';
    };

    window.addEventListener('mousemove', onWindowMouseMove, { passive: true });
    document.addEventListener('mouseleave', onDocumentMouseLeave);

    cleanups.push(() => {
      window.removeEventListener('mousemove', onWindowMouseMove);
      document.removeEventListener('mouseleave', onDocumentMouseLeave);
    });
  }

  ScrollTrigger.refresh();

  return () => {
    cleanups.forEach((fn) => fn());
    if (tickerCallback) {
      gsap.ticker.remove(tickerCallback);
      tickerCallback = null;
    }
    lenisInstance?.destroy();
    lenisInstance = null;
    parallaxBound = false;
    ScrollTrigger.getAll().forEach((st) => st.kill());
  };
}
