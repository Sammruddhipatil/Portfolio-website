import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExperienceItem, PortfolioService } from '../../services/portfolio.service';
import { hideFloatingPreview, showFloatingPreview } from '../../pro-animations';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="experience" class="relative py-20 lg:py-28 overflow-hidden bg-[#0c0d10] text-white">
      
      <!-- Ghost Watermark Background for Dark Section -->
      <div class="watermark-text watermark-text-dark">EXPERIENCE</div>

      <div class="site-container relative z-10">
        
        <!-- Section Header -->
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-14 gs-reveal">
          <div>
            <div class="section-tag section-tag-dark">
              <span>/</span>
              <span>EXPERIENCE</span>
            </div>
            <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-display tracking-tight">
              Professional Journey
            </h2>
          </div>

          <div class="flex items-center gap-2">
            <span class="text-xs font-mono text-neutral-400 bg-neutral-900 border border-neutral-800 px-3 py-1.5 rounded-full">
              Internships & Hands-On Engineering
            </span>
          </div>
        </div>

        <!-- Experience Rows (Reference Video Frame f_14 & f_15 Style) -->
        <div class="border-t border-white/10">
          <div 
            *ngFor="let exp of experiences(); let i = index"
            (mouseenter)="onExperienceHover(exp, i)"
            (mouseleave)="onExperienceLeave()"
            class="anim-experience-row gs-reveal py-8 sm:py-10 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6 group px-4 -mx-4 rounded-xl cursor-pointer">
            
            <!-- Left: Company & Role -->
            <div class="anim-exp-content space-y-2 max-w-xl">
              <div class="flex items-center gap-3">
                <span class="exp-row-number text-xs font-mono font-bold text-neutral-500 transition-colors">
                  0{{ i + 1 }}
                </span>
                <h3 class="exp-company-title text-xl sm:text-2xl font-bold font-display text-white transition-colors">
                  {{ exp.company }}
                </h3>
                <span class="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/10 text-neutral-300 border border-white/10">
                  {{ exp.type }}
                </span>
              </div>

              <p class="text-sm sm:text-base text-neutral-400 font-medium">
                {{ exp.role }}
              </p>

              <!-- Tags -->
              <div class="flex flex-wrap gap-2 pt-1">
                <span *ngFor="let tag of exp.tags" class="text-[11px] font-mono text-neutral-500 bg-white/[0.04] px-2.5 py-0.5 rounded">
                  #{{ tag }}
                </span>
              </div>
            </div>

            <!-- Right: Period & Arrow Action -->
            <div class="flex items-center gap-6 self-start md:self-center">
              <div class="text-right">
                <span class="text-xs sm:text-sm font-mono text-neutral-400 block font-semibold">
                  {{ exp.period }}
                </span>
                <span class="text-[11px] font-mono text-neutral-500">
                  {{ exp.location }}
                </span>
              </div>

              <div class="exp-arrow-circle anim-btn-arrow w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 transition-all">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7V16"></path>
                </svg>
              </div>
            </div>

          </div>
        </div>

        <!-- Detail Breakdown Drawer on Hover / Focus -->
        <div *ngIf="hoveredExperience()" class="mt-8 p-6 rounded-2xl bg-neutral-900/90 border border-white/10 text-xs sm:text-sm text-neutral-300 flex flex-col md:flex-row md:items-center justify-between gap-4 animate-fade-in">
          <div>
            <span class="text-[11px] font-mono uppercase text-emerald-400 font-bold tracking-wider block mb-1">
              Active Selection: {{ hoveredExperience()?.company }}
            </span>
            <p>{{ hoveredExperience()?.description }}</p>
          </div>
          <span class="text-neutral-400 text-xs font-mono shrink-0">
            Verified Internship Experience
          </span>
        </div>

      </div>
    </section>
  `,
  styles: [`
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(4px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in {
      animation: fadeIn 0.2s ease-out forwards;
    }
  `]
})
export class ExperienceComponent {
  private readonly portfolioService = inject(PortfolioService);

  readonly experiences = this.portfolioService.experiences;
  readonly hoveredExperience = signal<ExperienceItem | null>(null);

  onExperienceHover(exp: ExperienceItem, index: number): void {
    this.hoveredExperience.set(exp);
    this.portfolioService.floatingPreview.set({
      number: `0${index + 1}`,
      label: exp.period,
      title: exp.company,
      subtitle: exp.description,
      tags: exp.tags,
      badge: exp.type.toUpperCase()
    });
    showFloatingPreview();
  }

  onExperienceLeave(): void {
    this.hoveredExperience.set(null);
    hideFloatingPreview();
  }
}
