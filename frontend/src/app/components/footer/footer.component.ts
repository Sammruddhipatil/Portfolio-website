import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="py-8 bg-neutral-50 border-t border-neutral-200/80 text-xs text-neutral-500 font-mono">
      <div class="site-container flex flex-col sm:flex-row items-center justify-between gap-4">
        
        <div class="flex items-center gap-2">
          <span class="font-bold text-neutral-800">SAMRUDDHI PATIL</span>
          <span>•</span>
          <span>© 2026 Full-Stack Developer</span>
        </div>

        <div class="flex items-center gap-4">
          <span>Kolhapur, Maharashtra, India</span>
          <span>•</span>
          <button 
            type="button" 
            (click)="scrollToTop()"
            class="text-neutral-800 hover:underline flex items-center gap-1 font-semibold">
            <span>Back to Top</span>
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5"></path>
            </svg>
          </button>
        </div>

      </div>
    </footer>
  `
})
export class FooterComponent {
  scrollToTop(): void {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
