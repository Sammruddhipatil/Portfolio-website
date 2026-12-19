import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-languages',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="py-14 bg-neutral-50/80 border-b border-neutral-100">
      <div class="site-container">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div class="gs-reveal">
            <div class="section-tag mb-1">
              <span>/</span>
              <span>LANGUAGES</span>
            </div>
            <p class="text-xs text-neutral-500 font-mono">Multilingual Communication Capabilities</p>
          </div>

          <!-- Horizontal Language Layout -->
          <div class="flex flex-wrap items-center gap-4">
            <div 
              *ngFor="let lang of languages(); let i = index"
              class="gs-reveal flex items-center gap-3 px-4 py-2.5 rounded-full bg-white border border-neutral-200/90 shadow-sm hover:border-[#E05A47] transition-all">
              <span class="w-6 h-6 rounded-full bg-black text-white text-[10px] font-mono font-bold flex items-center justify-center">
                {{ lang.flag }}
              </span>
              <div>
                <span class="text-xs font-bold text-neutral-900 block leading-tight">{{ lang.name }}</span>
                <span class="text-[10px] text-neutral-500 font-mono">{{ lang.proficiency }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class LanguagesComponent {
  private readonly portfolioService = inject(PortfolioService);
  readonly languages = this.portfolioService.languages;
}
