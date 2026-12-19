import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="relative py-20 lg:py-28 overflow-hidden bg-white border-b border-neutral-100">
      
      <!-- Ghost Watermark Background -->
      <div class="watermark-text">ABOUT</div>

      <div class="site-container relative z-10">
        
        <!-- Section Header -->
        <div class="max-w-2xl mb-12 gs-reveal">
          <div class="section-tag">
            <span>/</span>
            <span>ABOUT ME</span>
          </div>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 font-display tracking-tight">
            Developer, Engineer, Builder
          </h2>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <!-- Authentic Portrait Card (Left) -->
          <div class="lg:col-span-5 flex justify-center gs-reveal">
            <div class="relative w-full max-w-[380px] rounded-3xl bg-neutral-100 border border-neutral-200/80 p-4 shadow-xl overflow-hidden group">
              <div class="aspect-[4/5] rounded-2xl overflow-hidden bg-neutral-200/60 flex items-end justify-center relative">
                <!-- Backlight glow -->
                <div class="absolute inset-0 bg-gradient-to-t from-neutral-900/10 to-transparent z-10 pointer-events-none"></div>
                <img 
                  src="/samruddhi-portrait.png" 
                  alt="Samruddhi Patil portrait" 
                  class="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <!-- Overlay Card Badge -->
              <div class="pt-4 flex items-center justify-between text-xs font-mono">
                <span class="font-bold text-neutral-900">Samruddhi Patil</span>
                <span class="text-neutral-500">Graduating Class '27</span>
              </div>
            </div>
          </div>

          <!-- Exact Bio & Metrics (Right) -->
          <div class="lg:col-span-7 space-y-6 gs-reveal">
            
            <div class="space-y-4 text-base sm:text-lg text-neutral-700 leading-relaxed font-body">
              <p class="font-medium text-neutral-900 text-lg sm:text-xl font-display">
                "I'm a passionate Full-Stack Developer and Computer Science Engineering student pursuing my B.Tech, graduating in 2027 from D. Y. Patil Agriculture & Technical University."
              </p>

              <p>
                "I enjoy building responsive, scalable, and user-friendly web applications."
              </p>

              <p class="text-neutral-600">
                "I am interested in connecting with developers, mentors, and technology professionals, and I look forward to contributing to meaningful software projects."
              </p>
            </div>

            <!-- Highlights Matrix -->
            <div class="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-neutral-100 font-mono">
              <div class="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/60">
                <span class="text-2xl sm:text-3xl font-extrabold text-neutral-900 block font-display">2027</span>
                <span class="text-[11px] text-neutral-500 font-semibold uppercase tracking-wider">B.Tech Graduation</span>
              </div>
              <div class="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/60">
                <span class="text-2xl sm:text-3xl font-extrabold text-neutral-900 block font-display">10+</span>
                <span class="text-[11px] text-neutral-500 font-semibold uppercase tracking-wider">Core Technologies</span>
              </div>
              <div class="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/60 col-span-2 sm:col-span-1">
                <span class="text-2xl sm:text-3xl font-extrabold text-emerald-600 block font-display">Open</span>
                <span class="text-[11px] text-neutral-500 font-semibold uppercase tracking-wider">To Work</span>
              </div>
            </div>

            <!-- Direct Social & Collaboration CTAs -->
            <div class="flex flex-wrap items-center gap-3 pt-2">
              <a href="#contact" class="btn-primary btn-magnetic anim-btn-arrow text-xs py-2.5 px-6">
                <span>Start a Conversation</span>
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7V16"></path>
                </svg>
              </a>

              <a 
                href="https://www.linkedin.com/in/samruddhi-patil56" 
                target="_blank" 
                rel="noopener noreferrer" 
                class="btn-outline text-xs py-2.5 px-5">
                <span>Connect on LinkedIn</span>
                <svg class="w-3.5 h-3.5 text-neutral-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  `
})
export class AboutComponent {
  private readonly portfolioService = inject(PortfolioService);
  readonly bio = this.portfolioService.personalInfo.aboutBio;
}
