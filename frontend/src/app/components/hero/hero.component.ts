import { Component, ElementRef, ViewChild, inject, afterNextRender } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';
import { playHeroPreloader } from '../../pro-animations';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="hero-wrapper hero-section" #heroRoot>
      <div class="hero-stage hero-inner" #heroContent>
        
        <!-- Top Oversized Typography: SAMRUDDHI PATIL -->
        <div class="hero-title-container">
          <h1 class="hero-title" #heroTitle>
            <span class="hero-mask-wrap hero-line-left">
              <span class="title-outlined hero-reveal-line inline-block">SAMRUDDHI</span>
            </span>
            <span class="hero-mask-wrap hero-line-right">
              <span class="title-solid hero-reveal-line inline-block">PATIL</span>
            </span>
          </h1>
        </div>

        <!-- Center Portrait: Authentic Photograph of Samruddhi Patil -->
        <div class="hero-portrait-wrapper" #portraitWrapper>
          <div class="hero-portrait-parallax h-full flex items-end justify-center">
            <img 
              #portraitImg
              src="/samruddhi-portrait.png" 
              alt="Samruddhi Patil - Full-Stack Developer" 
              class="hero-portrait-img hero-portrait"
              loading="eager"
            />
          </div>
        </div>

        <!-- Left Column: Full-Stack Developer + Subtitle + Button -->
        <div class="hero-left-content hero-side" #heroLeftContent>
          <h2 class="role-heading" #roleHeading>
            Full-Stack<br />Developer
          </h2>

          <p class="role-subtitle" #roleSubtitle>
            I'm a passionate Full-Stack Developer and Computer Science Engineering student building modern web applications and digital experiences.
          </p>

          <div class="role-btn-wrap" #roleBtnWrap>
            <a href="#contact" class="btn-collaborate btn-magnetic anim-btn-arrow">
              <span>Let's collaborate</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7V16"></path>
              </svg>
            </a>
          </div>
        </div>

        <!-- Right Column: 4 Social Capsule Pills -->
        <div class="hero-right-socials hero-side" #heroSocials>
          
          <!-- 1. Dribbble -->
          <a 
            href="https://dribbble.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="social-pill">
            <svg class="w-4 h-4 text-neutral-900 shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.312c-.28-.06-1.92-.38-3.77-.38-.4 0-.8.02-1.2.05a18.337 18.337 0 00-1.89-4.34c2.51-.35 4.54-.62 4.93-.642zm-6.605-2.61c2.14 0 4.09.79 5.6 2.1-.4.03-2.31.28-4.75.62a21.464 21.464 0 00-3.32-2.35c.78-.24 1.61-.37 2.47-.37zm-4.32 1.05c.98.66 2.06 1.48 3.09 2.37-1.12 3.03-2.07 6.27-2.73 9.47-1.94-1.28-3.23-3.46-3.23-5.94 0-2.36 1.15-4.46 2.87-5.9zm-.14 13.06c.64-3.08 1.56-6.19 2.65-9.12 1.35.43 2.76.71 4.2.82-.41 1.16-.76 2.36-1.05 3.59-3.25 1.16-5.46 4.2-5.8 4.71zm6.98 1.83c-.34-.48-1.57-2.36-1.57-4.45 0-.41.04-.81.12-1.2.3-.96.67-1.91 1.09-2.85 1.76.12 3.39.51 4.75.98a8.49 8.49 0 01-4.39 7.52zm5.77-3.24c-1.25-.45-2.75-.82-4.36-.94.27-1.14.6-2.26.98-3.33 1.69.04 3.19.34 3.49.4.03.62.05 1.24.05 1.87a8.44 8.44 0 01-.16 2z"/>
            </svg>
            <span class="social-label">Dribbble</span>
          </a>

          <!-- 2. Instagram -->
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="social-pill">
            <svg class="w-4 h-4 text-neutral-900 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
            <span class="social-label">Instagram</span>
          </a>

          <!-- 3. LinkedIn -->
          <a 
            href="https://www.linkedin.com/in/samruddhi-patil56" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="social-pill">
            <svg class="w-4 h-4 text-neutral-900 shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
            <span class="social-label">LinkedIn</span>
          </a>

          <!-- 4. YouTube -->
          <a 
            href="https://youtube.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="social-pill">
            <svg class="w-4 h-4 text-neutral-900 shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            <span class="social-label">YouTube</span>
          </a>

        </div>

        <!-- Discreet Replay Animation Trigger -->
        <button 
          type="button" 
          class="btn-replay" 
          (click)="replaySequence()" 
          title="Replay cinematic entrance animation"
          aria-label="Replay animation">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
          </svg>
          <span>Replay</span>
        </button>

      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
      position: relative;
    }

    /* Outer Wrapper clips the expanding hero cleanly so it doesn't create horizontal scrollbars */
    .hero-wrapper {
      position: relative;
      min-height: 100vh;
      min-height: 100dvh;
      overflow: hidden; /* prevents horizontal scrollbars during scale expansion */
      background: #111216; /* Atmosphere outer frame during pull-back transition */
    }

    /* Inner Hero Stage with Hardware Accelerated Transform/Opacity */
    .hero-inner {
      will-change: transform, opacity;
      transform-origin: center center;
      position: relative;
      width: 100%;
      height: 100vh;
      height: 100dvh;
      min-height: 660px;
      overflow: hidden; /* cleanly clips portrait when it is below viewport */
      background-color: #ffffff;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding-top: 5rem;
    }

    .hero-title-container {
      position: relative;
      z-index: 1;
      width: 100%;
      max-width: 1440px;
      margin: 0 auto;
      padding: clamp(0.5rem, 1.5vh, 1.8rem) 1rem 0;
      text-align: center;
      user-select: none;
    }

   .hero-title {
  font-family: 'Plus Jakarta Sans', 'Syne', sans-serif;
  font-size: clamp(2.4rem, 8vw, 9rem); /* was clamp(2.8rem, 7.2vw, 6.9rem) */
  font-weight: 850;
  line-height: 0.92;
  letter-spacing: -0.03em;
  text-transform: uppercase;
  display: flex;
  justify-content: center;
  align-items: baseline;
  gap: 0.18em; /* slightly tighter gap between SAMRUDDHI and PATIL */
  width: 100%;
  margin: 0;
  margin-left: clamp(-3.5rem, -5vw, -6rem); /* pulled slightly less far left */
  will-change: transform, opacity;
}

    .title-outlined {
      -webkit-text-stroke: 2.2px #0a0a0c;
      color: transparent;
      white-space: nowrap;
      transition: color 0.3s ease;
    }

    .title-solid {
      color: #0a0a0c;
      font-weight: 900;
      white-space: nowrap;
    }

    /* Centered Portrait resting flush at the bottom and overlapping the title */
    .hero-portrait-wrapper {
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      z-index: 5;
      display: flex;
      justify-content: center;
      align-items: flex-end;
      height: clamp(620px, 77vh, 850px);
      pointer-events: none;
      will-change: transform, opacity;
    }

    .hero-portrait-img {
      height: 100%;
      width: auto;
      object-fit: contain;
      object-position: bottom center;
      user-select: none;
      -webkit-user-drag: none;
      pointer-events: auto;
      will-change: transform, opacity, filter;
    }

    /* Left Side Content */
    .hero-left-content {
      position: absolute;
      bottom: clamp(2.8rem, 6.5vh, 4.5rem);
      left: clamp(2rem, 5.5vw, 6rem);
      z-index: 10;
      max-width: 380px;
    }

    .role-heading {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: clamp(1.8rem, 2.5vw, 2.5rem);
      font-weight: 800;
      color: #000000;
      line-height: 1.15;
      letter-spacing: -0.02em;
      margin-bottom: 0.65rem;
      will-change: transform, opacity;
    }

    .role-subtitle {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 0.94rem;
      font-weight: 500;
      color: #171717;
      line-height: 1.55;
      margin-bottom: 1.25rem;
      will-change: transform, opacity;
    }

    .role-btn-wrap {
      display: flex;
      align-items: center;
      will-change: transform, opacity;
    }

    .btn-collaborate {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.72rem 1.6rem;
      background-color: #000000;
      color: #ffffff;
      border-radius: 9999px;
      font-size: 0.88rem;
      font-weight: 700;
      text-decoration: none;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.14);
      transition: all 0.25s ease;
    }

    .btn-collaborate:hover {
      border-color: #E05A47;
    }

    /* Right Side Social Pills */
    .hero-right-socials {
      position: absolute;
      bottom: clamp(2.8rem, 6.5vh, 4.5rem);
      right: clamp(2rem, 5.5vw, 6rem);
      z-index: 10;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 0.7rem;
    }

    .social-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      width: 148px;
      padding: 0.62rem 1.2rem;
      background-color: #ffffff;
      border: 1.5px solid #d1d5db;
      border-radius: 9999px;
      text-decoration: none;
      transition: all 0.25s ease;
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.04);
      will-change: transform, opacity;
    }

    .social-pill:hover {
      border-color: #000000;
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
    }

    .social-label {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 0.86rem;
      font-weight: 700;
      color: #000000;
    }

    /* Discreet Replay Button placed on bottom-left */
    .btn-replay {
      position: absolute;
      bottom: 0.9rem;
      left: 1.5rem;
      right: auto;
      z-index: 20;
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.35rem 0.85rem;
      background: rgba(255, 255, 255, 0.9);
      border: 1px solid #e5e7eb;
      border-radius: 9999px;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 0.72rem;
      font-weight: 600;
      color: #6b7280;
      cursor: pointer;
      backdrop-filter: blur(8px);
      transition: all 0.2s ease;
      opacity: 0.75;
    }

    .btn-replay:hover {
      color: #000000;
      border-color: #000000;
      background: #ffffff;
      transform: translateY(-1px);
      opacity: 1 !important;
    }

    /* Responsive for Tablet & Mobile */
    @media (max-width: 900px) {
      .hero-inner {
        height: auto;
        min-height: auto;
        max-height: none;
        padding-top: 5.5rem;
        padding-bottom: 2.5rem;
      }
      .hero-title-container {
        margin-bottom: 1rem;
      }
      .hero-title {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 0.5rem;
        margin-left: 0 !important;
        font-size: clamp(2.2rem, 8.5vw, 4.2rem);
      }
      .title-outlined,
      .title-solid {
        text-align: center;
        white-space: nowrap;
      }
      .hero-portrait-wrapper {
        position: relative;
        left: auto;
        bottom: auto;
        transform: none;
        height: 380px;
        margin: 1rem auto;
      }
      .hero-left-content {
        position: relative;
        left: auto;
        bottom: auto;
        margin: 0 auto 1.5rem;
        text-align: center;
      }
      .role-heading {
        white-space: normal;
      }
      .role-btn-wrap {
        justify-content: center;
      }
      .hero-right-socials {
        position: relative;
        right: auto;
        bottom: auto;
        margin: 0 auto;
        align-items: center;
      }
    }
  `]
})
export class HeroComponent {
  @ViewChild('heroRoot') heroRoot?: ElementRef<HTMLElement>;
  @ViewChild('heroContent') heroContent?: ElementRef<HTMLElement>;
  @ViewChild('heroTitle') heroTitle?: ElementRef<HTMLElement>;
  @ViewChild('portraitWrapper') portraitWrapper?: ElementRef<HTMLElement>;
  @ViewChild('portraitImg') portraitImg?: ElementRef<HTMLImageElement>;
  @ViewChild('roleHeading') roleHeading?: ElementRef<HTMLElement>;
  @ViewChild('roleSubtitle') roleSubtitle?: ElementRef<HTMLElement>;
  @ViewChild('roleBtnWrap') roleBtnWrap?: ElementRef<HTMLElement>;
  @ViewChild('heroSocials') heroSocials?: ElementRef<HTMLElement>;

  private readonly portfolioService = inject(PortfolioService);

  constructor() {
    afterNextRender(() => {
      this.portfolioService.heroAnimationDone.set(true);
      if (typeof window !== 'undefined') {
        (window as any).__heroAnimationComplete = true;
        window.dispatchEvent(new CustomEvent('heroAnimationComplete'));
      }
    });
  }

  replaySequence(): void {
    playHeroPreloader();
  }
}
