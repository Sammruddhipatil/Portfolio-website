import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="skills" class="relative py-20 lg:py-28 overflow-hidden bg-neutral-50/60 border-b border-neutral-100">
      
      <!-- Ghost Watermark Background -->
      <div class="watermark-text">EXPERTISE</div>

      <div class="site-container relative z-10">
        
        <!-- Section Header -->
        <div class="max-w-2xl mb-12 gs-reveal">
          <div class="section-tag">
            <span>/</span>
            <span>TECHNICAL EXPERTISE</span>
          </div>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 font-display tracking-tight mb-3">
            Engineered Capabilities
          </h2>
          <p class="text-sm sm:text-base text-neutral-600 leading-relaxed">
            Multi-disciplinary technical foundation encompassing modern full-stack web architectures, database design, and hardware-software embedded systems.
          </p>
        </div>

        <!-- Category Grid (6 Distinct Categories) -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            *ngFor="let cat of categories(); let i = index"
            class="clean-card capability-card bg-white p-6 sm:p-7 rounded-3xl border border-neutral-200/90 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
            
            <div>
              <!-- Category Header -->
              <div class="flex items-center justify-between mb-4 pb-3 border-b border-neutral-100">
                <div class="flex items-center gap-2.5">
                  <span class="w-8 h-8 rounded-xl bg-neutral-100 border border-neutral-200 flex items-center justify-center text-xs font-mono font-bold text-neutral-800">
                    0{{ i + 1 }}
                  </span>
                  <h3 class="text-base font-extrabold text-neutral-900 font-display group-hover:text-black transition-colors">
                    {{ cat.title }}
                  </h3>
                </div>
                <span class="text-[11px] font-mono text-neutral-400 font-medium">
                  {{ cat.skills.length }} Skills
                </span>
              </div>

              <p class="text-xs text-neutral-500 mb-5 leading-relaxed">
                {{ cat.description }}
              </p>

              <!-- Interactive Skill Pills (No invented percentages) -->
              <div class="flex flex-wrap gap-2 mb-4">
                <div 
                  *ngFor="let skill of cat.skills"
                  class="px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-default"
                  [ngClass]="skill.highlighted 
                    ? 'bg-black text-white shadow-sm' 
                    : 'bg-neutral-100/90 text-neutral-700 hover:bg-neutral-200/90 border border-neutral-200/60'">
                  <span>{{ skill.name }}</span>
                </div>
              </div>
            </div>

            <!-- Footer Badge with Context -->
            <div class="pt-3 border-t border-neutral-100/80 flex items-center justify-between text-[11px] font-mono text-neutral-400">
              <span>CATEGORY</span>
              <span class="uppercase tracking-wider text-neutral-600 font-semibold">{{ cat.key }}</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  `
})
export class SkillsComponent {
  private readonly portfolioService = inject(PortfolioService);
  readonly categories = this.portfolioService.skillCategories;
}
