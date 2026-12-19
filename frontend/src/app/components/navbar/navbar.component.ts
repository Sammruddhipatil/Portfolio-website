import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="navbar-header anim-navbar" id="main-navbar" [class.nav-scrolled]="isScrolled()">
      <div class="navbar-inner">
        
        <!-- Left: Available for New Project Pill (Matching User Mockup) -->
        <a href="#contact" class="status-pill">
          <span class="pulse-dot anim-status-dot"></span>
          <span class="status-text">Available for New Project</span>
        </a>

        <!-- Center: Navigation Links (Matching User Mockup) -->
        <nav class="desktop-nav">
          <a href="#work" class="nav-item">
            <span>Work</span>
            <span class="nav-count">[40]</span>
          </a>
          <a href="#services" class="nav-item">
            <span>Service</span>
            <span class="nav-count">[4]</span>
          </a>
          <a href="#experience" class="nav-item">
            <span>Experience</span>
            <span class="nav-count">[9y+]</span>
          </a>
          <a href="#contact" class="nav-item">
            <span>Contact</span>
          </a>
        </nav>

        <!-- Right: Let's Talk CTA (Black Pill Button) -->
        <div class="navbar-right">
          <a href="#contact" class="btn-talk btn-magnetic anim-btn-arrow">
            <span>Let's Talk</span>
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7V16"></path>
            </svg>
          </a>

          <!-- Mobile Hamburger Toggle -->
          <button 
            type="button"
            (click)="toggleMobileMenu()" 
            class="mobile-toggle"
            [attr.aria-expanded]="mobileMenuOpen()"
            aria-label="Toggle navigation">
            <svg *ngIf="!mobileMenuOpen()" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"></path>
            </svg>
            <svg *ngIf="mobileMenuOpen()" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

      </div>

      <!-- Mobile Dropdown Menu -->
      <div *ngIf="mobileMenuOpen()" class="mobile-menu-drawer">
        <nav class="flex flex-col gap-3 font-bold text-black">
          <a (click)="closeMobileMenu()" href="#work" class="py-2 border-b border-neutral-100 flex justify-between items-center text-black font-bold">
            <span>Work</span>
            <span class="text-xs text-neutral-700 font-mono font-bold">[40]</span>
          </a>
          <a (click)="closeMobileMenu()" href="#services" class="py-2 border-b border-neutral-100 flex justify-between items-center text-black font-bold">
            <span>Service</span>
            <span class="text-xs text-neutral-700 font-mono font-bold">[4]</span>
          </a>
          <a (click)="closeMobileMenu()" href="#experience" class="py-2 border-b border-neutral-100 flex justify-between items-center text-black font-bold">
            <span>Experience</span>
            <span class="text-xs text-neutral-700 font-mono font-bold">[9y+]</span>
          </a>
          <a (click)="closeMobileMenu()" href="#contact" class="py-2 text-black font-bold">Contact</a>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    .navbar-header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 50;
      background-color: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(12px);
      transition: all 0.3s ease;
    }

    .nav-scrolled {
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
      border-bottom: 1px solid rgba(0, 0, 0, 0.05);
    }

    .navbar-inner {
      max-width: 1400px;
      width: 100%;
      margin: 0 auto;
      padding: 1.1rem clamp(1.5rem, 3.5vw, 3.5rem);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    /* Left Status Pill */
    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      padding: 0.48rem 1.2rem;
      border-radius: 9999px;
      background-color: #ffffff;
      border: 1.5px solid #d1d5db;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
      text-decoration: none;
      transition: all 0.25s ease;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .status-pill:hover {
      border-color: #000000;
      transform: translateY(-1px);
    }

    .pulse-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: #10b981;
      position: relative;
    }

    .pulse-dot::after {
      content: '';
      position: absolute;
      inset: -3px;
      border-radius: 50%;
      background-color: rgba(16, 185, 129, 0.3);
      animation: pulse-ring 2s cubic-bezier(0.45, 0, 0.55, 1) infinite;
    }

    @keyframes pulse-ring {
      0% { transform: scale(0.95); opacity: 0.9; }
      50% { transform: scale(1.9); opacity: 0; }
      100% { transform: scale(0.95); opacity: 0.9; }
    }

    .status-text {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 0.86rem;
      font-weight: 700;
      color: #000000;
      letter-spacing: -0.01em;
    }

    /* Desktop Navigation - Equal Spacing Across Navbar */
    .desktop-nav {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: space-evenly;
      margin: 0 clamp(1rem, 2.5vw, 3rem);
    }

    .nav-item {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 0.88rem;
      font-weight: 700;
      color: #000000;
      text-decoration: none;
      transition: opacity 0.2s ease;
      letter-spacing: -0.01em;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .nav-item:hover {
      color: #000000;
      opacity: 0.6;
    }

    .nav-count {
      font-family: 'Space Grotesk', monospace;
      font-size: 0.75rem;
      font-weight: 700;
      color: #4b5563;
    }

    /* Right CTA */
    .navbar-right {
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }

    .btn-talk {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.58rem 1.4rem;
      background-color: #000000;
      color: #ffffff;
      border-radius: 9999px;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 0.86rem;
      font-weight: 700;
      text-decoration: none;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.16);
      transition: all 0.25s ease;
      white-space: nowrap;
    }

    .btn-talk:hover {
      border-color: #E05A47;
    }

    .mobile-toggle {
      display: none;
      padding: 0.45rem;
      border-radius: 9999px;
      border: 1px solid #e5e7eb;
      background: #ffffff;
      color: #111827;
      cursor: pointer;
    }

    .mobile-menu-drawer {
      background-color: #ffffff;
      border-bottom: 1px solid #e5e7eb;
      padding: 1.5rem;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
    }

    @media (max-width: 768px) {
      .desktop-nav {
        display: none;
      }
      .mobile-toggle {
        display: block;
      }
    }
  `]
})
export class NavbarComponent {
  readonly mobileMenuOpen = signal(false);
  readonly isScrolled = signal(false);

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.isScrolled.set(window.scrollY > 20);
      }, { passive: true });
    }
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update(v => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
