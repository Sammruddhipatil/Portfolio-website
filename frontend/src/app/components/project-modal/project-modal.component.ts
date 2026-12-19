import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../services/portfolio.service';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="project" class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in" (click)="close()">
      <div 
        class="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-neutral-200 p-6 sm:p-8 relative anim-modal-box" 
        (click)="$event.stopPropagation()">
        
        <!-- Close Button -->
        <button 
          type="button"
          (click)="close()" 
          class="absolute top-6 right-6 w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 flex items-center justify-center transition-colors"
          aria-label="Close modal">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>

        <!-- Category & Badge -->
        <div class="flex items-center gap-2 mb-3">
          <span class="px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase bg-black text-white font-mono">
            {{ project.category }}
          </span>
          <span *ngIf="project.badge" class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-neutral-100 text-neutral-700">
            {{ project.badge }}
          </span>
        </div>

        <h3 class="text-2xl sm:text-3xl font-extrabold text-neutral-900 font-display mb-2">
          {{ project.title }}
        </h3>

        <p class="text-sm font-medium text-neutral-500 mb-6 font-mono">
          {{ project.tagline }}
        </p>

        <!-- Mockup Visual Showcase -->
        <div class="rounded-2xl p-6 sm:p-8 mb-6 bg-gradient-to-br from-neutral-900 to-neutral-800 text-white relative overflow-hidden">
          <div class="flex items-center gap-2 mb-4">
            <span class="w-3 h-3 rounded-full bg-red-500/80"></span>
            <span class="w-3 h-3 rounded-full bg-yellow-500/80"></span>
            <span class="w-3 h-3 rounded-full bg-green-500/80"></span>
            <span class="text-xs text-neutral-400 font-mono ml-2">preview://{{ project.id }}.local</span>
          </div>

          <div class="bg-neutral-950/70 border border-neutral-700/60 rounded-xl p-5 space-y-3">
            <div class="flex justify-between items-center text-xs text-neutral-400 font-mono border-b border-neutral-800 pb-2">
              <span>SYSTEM ARCHITECTURE</span>
              <span class="text-emerald-400">STATUS: PRODUCTION READY</span>
            </div>
            <p class="text-sm text-neutral-300 leading-relaxed">
              {{ project.description }}
            </p>
          </div>
        </div>

        <!-- Key Features -->
        <div class="mb-6">
          <h4 class="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono mb-3">Key Engineering Features</h4>
          <ul class="space-y-2">
            <li *ngFor="let feat of project.features" class="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700">
              <span class="w-1.5 h-1.5 rounded-full bg-black mt-2 shrink-0"></span>
              <span>{{ feat }}</span>
            </li>
          </ul>
        </div>

        <!-- Tech Stack Pills -->
        <div class="mb-8">
          <h4 class="text-xs font-bold uppercase tracking-wider text-neutral-400 font-mono mb-3">Technologies Used</h4>
          <div class="flex flex-wrap gap-2">
            <span *ngFor="let tech of project.technologies" class="px-3 py-1 rounded-full text-xs font-semibold bg-neutral-100 text-neutral-800 border border-neutral-200">
              {{ tech }}
            </span>
          </div>
        </div>

        <!-- Actions -->
        <div class="flex items-center gap-3 pt-4 border-t border-neutral-100">
          <a [href]="project.githubUrl" target="_blank" rel="noopener noreferrer" class="btn-primary anim-btn-arrow text-xs py-2.5 px-5 flex-1 justify-center">
            <span>View on GitHub</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7V16"></path>
            </svg>
          </a>
          <button type="button" (click)="close()" class="btn-outline text-xs py-2.5 px-5">
            Close
          </button>
        </div>

      </div>
    </div>
  `,
  styles: [`
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes scaleUp {
      from { opacity: 0; transform: scale(0.95); }
      to { opacity: 1; transform: scale(1); }
    }
    .animate-fade-in {
      animation: fadeIn 0.2s ease-out forwards;
    }
    .animate-scale-up {
      animation: scaleUp 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
  `]
})
export class ProjectModalComponent {
  @Input() project: Project | null = null;
  @Output() closeEvent = new EventEmitter<void>();

  close(): void {
    this.closeEvent.emit();
  }
}
