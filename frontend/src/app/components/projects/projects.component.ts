import { Component, computed, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService, Project } from '../../services/portfolio.service';
import { ProjectModalComponent } from '../project-modal/project-modal.component';
import { bindProjectCards } from '../../pro-animations';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, ProjectModalComponent],
  template: `
    <section id="work" class="work-section-root work-section-wrapper curtain-section relative pt-24 sm:pt-28 lg:pt-32 pb-20 lg:pb-28 overflow-hidden bg-white border-b border-neutral-100">
      
      <!-- Large Faint Background Watermark Text: PORTFOLIO -->
      <div class="watermark-portfolio" aria-hidden="true">PORTFOLIO</div>

      <div class="site-container relative z-10">
        
        <!-- Section Header (Matching Reference Image 2 & 3) -->
        <div class="section-header-block work-header-anim mb-12">
          
          <div class="text-center mb-8 gs-reveal">
            <h2 class="selected-work-headline">
              /SELECTED WORK
            </h2>
          </div>

          <!-- Category Navigation Bar (Matching Reference Image 2 & 3) -->
          <div class="category-nav-bar gs-reveal flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-neutral-100">
            <!-- Left: Clean Category Navigation Tabs -->
            <div class="flex flex-wrap items-center gap-6 sm:gap-8">
              <button 
                type="button"
                *ngFor="let cat of categories"
                (click)="selectedCategory.set(cat)"
                class="category-tab-link"
                [class.active]="selectedCategory() === cat">
                <span>{{ cat }}</span>
                <span class="tab-count">({{ getCategoryCount(cat) }})</span>
              </button>
            </div>

            <!-- Right: View All Work Pill Button -->
            <a 
              href="#work" 
              (click)="selectedCategory.set('All')"
              class="view-all-pill anim-btn-arrow">
              <span>View All Work</span>
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7V16"></path>
              </svg>
            </a>
          </div>

        </div>

        <!-- Projects Grid Showcase -->
        <div class="projects-grid work-cards-grid grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <article 
            *ngFor="let project of filteredProjects()"
            class="project-card work-card-anim card-tilt group bg-neutral-50/50 hover:bg-white border border-neutral-200/90 rounded-3xl overflow-hidden flex flex-col justify-between">
            <div class="card-glare" aria-hidden="true"></div>
            
            <!-- Card Visual Mockup Showcase -->
            <div class="p-6 pb-2">
              <div class="anim-card-media relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-850 to-neutral-950 border border-neutral-800 p-5 flex flex-col justify-between shadow-inner">
                
                <!-- Browser Bar Mockup -->
                <div class="flex items-center justify-between border-b border-neutral-800/80 pb-3">
                  <div class="flex items-center gap-1.5">
                    <span class="w-2.5 h-2.5 rounded-full bg-neutral-700"></span>
                    <span class="w-2.5 h-2.5 rounded-full bg-neutral-700"></span>
                    <span class="w-2.5 h-2.5 rounded-full bg-neutral-700"></span>
                  </div>
                  <span class="text-[11px] font-mono text-neutral-400 truncate max-w-[200px]">
                    app://{{ project.id }}
                  </span>
                  <span class="text-[10px] font-mono text-emerald-400 bg-emerald-950/70 border border-emerald-800/60 px-2 py-0.5 rounded-full">
                    LIVE
                  </span>
                </div>

                <!-- Interactive UI Graphic Content -->
                <div class="my-auto py-4 space-y-3">
                  <div class="flex items-center justify-between">
                    <div class="inline-block px-2.5 py-1 rounded bg-white/10 backdrop-blur-md text-[11px] font-mono font-medium text-neutral-300">
                      {{ project.category }}
                    </div>
                    <span *ngIf="project.badge" class="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 border border-neutral-700">
                      {{ project.badge }}
                    </span>
                  </div>

                  <h4 class="text-lg sm:text-xl font-bold text-white font-display leading-snug line-clamp-2">
                    {{ project.title }}
                  </h4>

                  <p class="text-xs text-neutral-400 line-clamp-2 font-body">
                    {{ project.tagline }}
                  </p>

                  <!-- Mini Data Metrics Strip -->
                  <div class="grid grid-cols-3 gap-2 pt-2 border-t border-neutral-800/60 text-[10px] font-mono text-neutral-400">
                    <div>
                      <span class="block text-neutral-500">ENGINE</span>
                      <span class="text-neutral-300 font-semibold truncate">{{ project.technologies[0] }}</span>
                    </div>
                    <div>
                      <span class="block text-neutral-500">STACK</span>
                      <span class="text-neutral-300 font-semibold truncate">{{ project.technologies[1] || 'Node.js' }}</span>
                    </div>
                    <div>
                      <span class="block text-neutral-500">STATE</span>
                      <span class="text-emerald-400 font-semibold">Active</span>
                    </div>
                  </div>
                </div>

                <!-- Hover Overlay Peek -->
                <div class="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 p-4">
                  <button 
                    type="button"
                    (click)="openModal(project)"
                    class="btn-primary text-xs py-2 px-4 shadow-lg">
                    <span>Quick Preview</span>
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"></path>
                      <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </button>
                </div>

              </div>
            </div>

            <!-- Card Bottom Metadata -->
            <div class="p-6 pt-3 flex flex-col justify-between flex-1">
              <div>
                <div class="flex items-center justify-between mb-2">
                  <span class="text-xs font-mono font-semibold uppercase tracking-wider text-neutral-400">
                    {{ project.category }}
                  </span>
                  <span *ngIf="project.badge" class="text-[10px] font-bold text-neutral-600 bg-neutral-100 px-2 py-0.5 rounded-full">
                    {{ project.badge }}
                  </span>
                </div>

                <h3 class="text-xl font-extrabold text-neutral-900 font-display group-hover:text-black transition-colors mb-2">
                  {{ project.title }}
                </h3>

                <p class="text-xs sm:text-sm text-neutral-600 mb-4 line-clamp-2">
                  {{ project.description }}
                </p>

                <!-- Technology Pills -->
                <div class="flex flex-wrap gap-1.5 mb-5">
                  <span 
                    *ngFor="let tech of project.technologies" 
                    class="px-2.5 py-1 rounded-full text-[11px] font-medium bg-neutral-100 text-neutral-700 border border-neutral-200/60">
                    {{ tech }}
                  </span>
                </div>
              </div>

              <!-- Action Row Buttons -->
              <div class="flex items-center gap-3 pt-3 border-t border-neutral-100">
                <button 
                  type="button"
                  (click)="openModal(project)" 
                  class="btn-primary anim-btn-arrow text-xs py-2 px-4 flex-1 justify-center">
                  <span>View Project</span>
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7V16"></path>
                  </svg>
                </button>

                <a 
                  [href]="project.githubUrl" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  class="btn-outline text-xs py-2 px-4 justify-center"
                  title="View repository on GitHub">
                  <svg class="w-4 h-4 text-neutral-800" fill="currentColor" viewBox="0 0 24 24">
                    <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                  <span>Code</span>
                </a>
              </div>
            </div>

          </article>
        </div>

      </div>

      <!-- Quick View Modal -->
      <app-project-modal 
        [project]="activeModalProject()" 
        (closeEvent)="closeModal()">
      </app-project-modal>

    </section>
  `,
  styles: [`
    :host {
      display: block;
      position: relative;
    }

    .curtain-section {
      position: relative;
      background-color: #ffffff;
      border-top: 1px solid #f3f4f6;
    }

    .watermark-portfolio {
      position: absolute;
      top: 1.5rem;
      left: 50%;
      transform: translateX(-50%);
      transform-origin: center center;
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: clamp(4.5rem, 13vw, 10rem);
      font-weight: 900;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: rgba(0, 0, 0, 0.04);
      line-height: 1;
      pointer-events: none;
      user-select: none;
      z-index: 0;
      white-space: nowrap;
      will-change: transform, opacity;
    }

    .work-header-anim {
      will-change: transform, opacity;
    }

    .selected-work-headline {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: clamp(2.4rem, 5.2vw, 3.8rem);
      font-weight: 700;
      line-height: 1.1;
      letter-spacing: -0.02em;
      color: #111216;
      text-transform: uppercase;
      margin: 0 auto;
    }

    .category-tab-link {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      font-size: 0.92rem;
      font-weight: 500;
      color: #71717a;
      background: transparent;
      border: none;
      padding: 0.35rem 0;
      cursor: pointer;
      position: relative;
      transition: color 0.2s ease;
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
    }

    .category-tab-link:hover {
      color: #09090b;
    }

    .category-tab-link.active {
      color: #09090b;
      font-weight: 700;
    }

    .category-tab-link.active::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      width: 100%;
      height: 2px;
      background-color: #09090b;
      border-radius: 9999px;
    }

    .tab-count {
      font-size: 0.72rem;
      color: inherit;
      opacity: 0.75;
      font-weight: 500;
    }

    .view-all-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.5rem 1.2rem;
      border: 1px solid #e4e4e7;
      border-radius: 9999px;
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      font-size: 0.82rem;
      font-weight: 600;
      color: #18181b;
      text-decoration: none;
      background-color: #ffffff;
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);
      transition: all 0.25s ease;
    }

    .view-all-pill:hover {
      border-color: #18181b;
      background-color: #fafafa;
      transform: translateY(-1px);
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.08);
    }

    .work-card-anim {
      will-change: transform, opacity;
    }
  `]
})
export class ProjectsComponent {
  private readonly portfolioService = inject(PortfolioService);

  readonly categories = ['All', 'Web Development', 'Full-Stack', 'UI/UX', 'Other Projects'] as const;
  readonly selectedCategory = signal<string>('All');
  readonly activeModalProject = signal<Project | null>(null);

  readonly allProjects = this.portfolioService.projects;

  readonly filteredProjects = computed(() => {
    const cat = this.selectedCategory();
    const list = this.allProjects();
    if (cat === 'All') return list;
    return list.filter(p => p.category === cat);
  });

  constructor() {
    effect(() => {
      this.filteredProjects();
      if (typeof window !== 'undefined') {
        requestAnimationFrame(() => bindProjectCards());
      }
    });
  }

  getCategoryCount(cat: string): number {
    if (cat === 'All') return this.allProjects().length;
    return this.allProjects().filter(p => p.category === cat).length;
  }

  openModal(project: Project): void {
    this.activeModalProject.set(project);
  }

  closeModal(): void {
    this.activeModalProject.set(null);
  }
}
