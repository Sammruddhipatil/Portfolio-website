import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService, ServiceItem } from '../../services/portfolio.service';
import { hideFloatingPreview, showFloatingPreview } from '../../pro-animations';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="services" class="relative py-20 lg:py-28 overflow-hidden bg-white border-b border-neutral-100">
      
      <!-- Ghost Watermark Background -->
      <div class="watermark-text">SERVICES</div>

      <div class="site-container relative z-10">
        
        <!-- Section Header -->
        <div class="max-w-2xl mb-12 gs-reveal">
          <div class="section-tag">
            <span>/</span>
            <span>SERVICES</span>
          </div>
          <h2 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-900 font-display tracking-tight mb-3">
            What I Can Build For You
          </h2>
          <p class="text-sm sm:text-base text-neutral-600 leading-relaxed">
            Click on any discipline to explore technical scope, deliverable specifications, and visual architectures.
          </p>
        </div>

        <!-- Accordion Rows (Reference Video Frame f_11 Style) -->
        <div class="border-t border-neutral-200">
          <div 
            *ngFor="let s of services()" 
            (mouseenter)="onServiceHover(s)"
            (mouseleave)="onServiceLeave()"
            class="anim-service-row gs-reveal border-b border-neutral-200 px-4 sm:px-6 -mx-4 sm:-mx-6 rounded-3xl"
            [class.active]="activeServiceId() === s.id"
            [class.my-4]="activeServiceId() === s.id"
            [class.hover:bg-neutral-50/70]="activeServiceId() !== s.id">
            
            <!-- Always-Visible Header Row -->
            <button
              type="button"
              (click)="toggleService(s.id)"
              [attr.aria-expanded]="activeServiceId() === s.id"
              class="w-full py-6 sm:py-8 flex items-center justify-between text-left cursor-pointer group">
              
              <div class="flex items-baseline gap-4 sm:gap-8">
                <span 
                  class="service-row-number text-sm sm:text-base font-mono font-bold transition-colors"
                  [ngClass]="activeServiceId() === s.id ? 'text-[#E05A47]' : 'text-neutral-400'">
                  {{ s.number }}
                </span>
                <h3 
                  class="text-xl sm:text-2xl lg:text-3xl font-extrabold font-display transition-transform duration-300"
                  [ngClass]="activeServiceId() === s.id ? 'text-white' : 'text-neutral-900 group-hover:translate-x-1.5'">
                  {{ s.title }}
                </h3>
              </div>

              <!-- Arrow / Close Indicator (rotates 45deg on active) -->
              <div 
                class="service-arrow-circle w-10 h-10 rounded-full border flex items-center justify-center transition-all shrink-0"
                [ngClass]="activeServiceId() === s.id 
                  ? 'border-[#E05A47] text-[#E05A47]' 
                  : 'border-neutral-200 text-neutral-400'">
                <svg class="w-4 h-4 anim-service-arrow" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7V16"></path>
                </svg>
              </div>
            </button>

            <!-- Smooth CSS grid-template-rows Expandable Body -->
            <div class="anim-service-body">
              <div class="anim-service-body-inner">
                <div class="pb-8 pt-2 max-w-3xl space-y-5">
                  <div class="flex items-center gap-3">
                    <span class="text-xs font-mono font-bold tracking-widest text-[#E05A47] uppercase bg-[#E05A47]/10 border border-[#E05A47]/40 px-2.5 py-1 rounded-full">
                      Service {{ s.number }}
                    </span>
                    <span class="text-xs font-mono text-neutral-400">PROD READY</span>
                  </div>

                  <p class="text-sm sm:text-base text-neutral-300 leading-relaxed">
                    {{ s.fullDesc }}
                  </p>

                  <!-- Deliverables Checklist -->
                  <div class="pt-2">
                    <h4 class="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono mb-2.5">Key Deliverables</h4>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div *ngFor="let d of s.deliverables" class="flex items-center gap-2 text-xs sm:text-sm text-neutral-300">
                        <span class="w-1.5 h-1.5 rounded-full bg-[#E05A47]"></span>
                        <span>{{ d }}</span>
                      </div>
                    </div>
                  </div>

                  <!-- Tech Tags -->
                  <div class="pt-3">
                    <h4 class="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono mb-2">Core Technologies</h4>
                    <div class="flex flex-wrap gap-2">
                      <span *ngFor="let t of s.technologies" class="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-neutral-200 border border-white/10">
                        {{ t }}
                      </span>
                    </div>
                  </div>

                  <!-- Inquire Button -->
                  <div class="pt-4">
                    <a href="#contact" class="btn-primary btn-magnetic anim-btn-arrow text-xs py-2.5 px-6 bg-white text-black border-white">
                      <span>Inquire About This Service</span>
                      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7V16"></path>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  `,
  styles: [`
    @keyframes accordionExpand {
      from { opacity: 0; transform: translateY(-8px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-accordion-expand {
      animation: accordionExpand 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
  `]
})
export class ServicesComponent {
  private readonly portfolioService = inject(PortfolioService);

  readonly services = this.portfolioService.services;
  readonly activeServiceId = signal<string | null>('srv-1'); // Default open 01 like in video

  toggleService(id: string): void {
    if (this.activeServiceId() === id) {
      this.activeServiceId.set(null);
    } else {
      this.activeServiceId.set(id);
    }
  }

  onServiceHover(s: ServiceItem): void {
    this.portfolioService.floatingPreview.set({
      number: s.number,
      label: s.mockupTitle,
      title: s.title,
      subtitle: s.shortDesc,
      tags: s.technologies,
      badge: 'SERVICE'
    });
    showFloatingPreview();
  }

  onServiceLeave(): void {
    hideFloatingPreview();
  }
}
