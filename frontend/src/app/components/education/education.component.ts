import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="education" class="relative py-20 lg:py-28 overflow-hidden bg-white border-b border-neutral-100">
      
      <!-- Ghost Watermark Background -->
      <div class="watermark-text">EDUCATION</div>

      <div class="site-container relative z-10">
        
        <!-- Section Header -->
        <div class="max-w-2xl mb-14 gs-reveal">
          <div class="section-tag">
            <span>/</span>
            <span>EDUCATION</span>
          </div>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 font-display tracking-tight mb-3">
            Academic Background
          </h2>
          <p class="text-sm sm:text-base text-neutral-600 leading-relaxed">
            Formal engineering foundations in Computer Engineering and Electronics & Telecommunications.
          </p>
        </div>

        <!-- Education Timeline -->
        <div class="space-y-6 max-w-4xl">
          <div 
            *ngFor="let edu of educationList(); let i = index"
            class="clean-card gs-reveal p-6 sm:p-8 rounded-3xl border border-neutral-200/90 hover:shadow-lg transition-all duration-300">
            
            <div class="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
              <div>
                <div class="flex items-center gap-2 mb-2">
                  <span class="w-6 h-6 rounded-full bg-black text-white text-[11px] font-mono font-bold flex items-center justify-center">
                    0{{ i + 1 }}
                  </span>
                  <span class="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500">
                    {{ edu.degree }} • {{ edu.field }}
                  </span>
                  <span class="text-[11px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full ml-1">
                    {{ edu.status }}
                  </span>
                </div>

                <h3 class="text-xl sm:text-2xl font-bold font-display text-neutral-900">
                  {{ edu.institution }}
                </h3>
              </div>

              <!-- Duration & Location -->
              <div class="text-left md:text-right shrink-0">
                <span class="text-xs sm:text-sm font-mono font-semibold text-neutral-800 block">
                  {{ edu.duration }}
                </span>
                <span class="text-xs text-neutral-500 font-mono">
                  {{ edu.location }}
                </span>
              </div>
            </div>

            <!-- Highlights -->
            <ul class="space-y-2 pt-2 border-t border-neutral-100 text-xs sm:text-sm text-neutral-600">
              <li *ngFor="let item of edu.highlights" class="flex items-start gap-2">
                <span class="w-1.5 h-1.5 rounded-full bg-black mt-2 shrink-0"></span>
                <span>{{ item }}</span>
              </li>
            </ul>

          </div>
        </div>

      </div>
    </section>
  `
})
export class EducationComponent {
  private readonly portfolioService = inject(PortfolioService);
  readonly educationList = this.portfolioService.education;
}
