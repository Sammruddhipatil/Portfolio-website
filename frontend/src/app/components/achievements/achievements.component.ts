import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="relative py-20 lg:py-24 overflow-hidden bg-neutral-50/50 border-b border-neutral-100">
      
      <!-- Ghost Watermark Background -->
      <div class="watermark-text">HONORS</div>

      <div class="site-container relative z-10">
        
        <!-- Section Header -->
        <div class="max-w-2xl mb-12 gs-reveal">
          <div class="section-tag">
            <span>/</span>
            <span>ACHIEVEMENTS</span>
          </div>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 font-display tracking-tight mb-3">
            Recognitions & Leadership
          </h2>
          <p class="text-sm sm:text-base text-neutral-600 leading-relaxed">
            Key competitive hackathons and engineering club initiatives.
          </p>
        </div>

        <!-- Achievements Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          <div 
            *ngFor="let ach of achievements(); let i = index"
            class="clean-card gs-reveal bg-white p-7 rounded-3xl border border-neutral-200/90 shadow-sm hover:shadow-md transition-all duration-300">
            
            <div class="flex items-center justify-between mb-4">
              <span class="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500 bg-neutral-100 px-3 py-1 rounded-full">
                {{ ach.category }}
              </span>
              <span class="text-xs font-mono text-neutral-400 font-semibold">
                {{ ach.date }}
              </span>
            </div>

            <h3 class="text-xl font-bold font-display text-neutral-900 mb-1">
              {{ ach.title }}
            </h3>

            <p class="text-xs font-mono text-neutral-500 mb-3">
              {{ ach.subtitle }}
            </p>

            <p class="text-xs sm:text-sm text-neutral-600 leading-relaxed">
              {{ ach.description }}
            </p>

          </div>
        </div>

      </div>
    </section>
  `
})
export class AchievementsComponent {
  private readonly portfolioService = inject(PortfolioService);
  readonly achievements = this.portfolioService.achievements;
}
