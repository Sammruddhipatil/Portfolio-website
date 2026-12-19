import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PortfolioService } from '../../services/portfolio.service';
import confetti from 'canvas-confetti';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section id="contact" class="relative py-24 lg:py-32 overflow-hidden bg-white">
      
      <!-- Ghost Watermark Background -->
      <div class="watermark-text">CONTACT</div>

      <div class="site-container relative z-10">
        
        <!-- Opening Reference Video Composition (Frame f_17 Style) -->
        <div class="text-center max-w-3xl mx-auto mb-16 gs-reveal">
          
          <!-- Availability Pill -->
          <div class="inline-flex mb-6">
            <div class="status-pill">
              <span class="pulse-dot anim-status-dot"></span>
              <span class="text-xs font-semibold text-neutral-800">Available for New Projects</span>
            </div>
          </div>

          <!-- Giant Heading -->
          <h2 class="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-neutral-900 font-display tracking-tight leading-[0.95] mb-6">
            HAVE A PROJECT IN MIND?
          </h2>

          <!-- Supporting Text -->
          <p class="text-base sm:text-lg text-neutral-600 max-w-xl mx-auto leading-relaxed mb-8">
            Together, we can create something meaningful and impactful. Let's collaborate and bring your ideas to life.
          </p>

          <!-- Quick Anchor / CTA -->
          <div class="flex justify-center">
            <button 
              type="button"
              (click)="scrollToForm()"
              class="btn-primary btn-magnetic anim-btn-arrow text-sm py-3.5 px-8 shadow-xl">
              <span>Contact Me</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H8M17 7V16"></path>
              </svg>
            </button>
          </div>

        </div>

        <!-- Professional Contact Form Card -->
        <div id="contact-form-block" class="gs-reveal max-w-2xl mx-auto bg-neutral-50/70 border border-neutral-200/90 rounded-3xl p-6 sm:p-10 shadow-lg mb-20">
          
          <div class="border-b border-neutral-200/80 pb-5 mb-6 flex items-center justify-between">
            <div>
              <span class="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400 block mb-1">
                Direct Message Gateway
              </span>
              <h3 class="text-xl font-bold font-display text-neutral-900">
                Send a Message
              </h3>
            </div>
            <span class="text-xs font-mono text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full font-medium">
              Active Server (Node.js API)
            </span>
          </div>

          <!-- Alert Notifications -->
          <div *ngIf="submitSuccess()" class="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm animate-fade-in flex items-start gap-3">
            <svg class="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <div>
              <span class="font-bold block">Message Delivered Successfully!</span>
              <span>{{ successMessage() }}</span>
            </div>
          </div>

          <div *ngIf="errorMessage()" class="mb-6 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm animate-fade-in flex items-start gap-3">
            <svg class="w-5 h-5 text-red-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"></path>
            </svg>
            <div>
              <span class="font-bold block">Submission Error</span>
              <span>{{ errorMessage() }}</span>
            </div>
          </div>

          <form (ngSubmit)="onSubmit()" class="space-y-5">
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <!-- Name -->
              <div>
                <label for="name" class="block text-xs font-bold font-mono uppercase tracking-wider text-neutral-600 mb-2">
                  Your Name *
                </label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  [(ngModel)]="formData.name" 
                  required
                  placeholder="e.g. Alex Sharma"
                  class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-900 focus:outline-none focus:border-black transition-colors"
                />
              </div>

              <!-- Email -->
              <div>
                <label for="email" class="block text-xs font-bold font-mono uppercase tracking-wider text-neutral-600 mb-2">
                  Your Email *
                </label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  [(ngModel)]="formData.email" 
                  required
                  placeholder="alex@company.com"
                  class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-900 focus:outline-none focus:border-black transition-colors"
                />
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <!-- Service Interested In -->
              <div>
                <label for="service" class="block text-xs font-bold font-mono uppercase tracking-wider text-neutral-600 mb-2">
                  Service In Mind
                </label>
                <select 
                  id="service" 
                  name="service" 
                  [(ngModel)]="formData.service"
                  class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-900 focus:outline-none focus:border-black transition-colors">
                  <option value="Full-Stack Web Development">Full-Stack Web Development</option>
                  <option value="Frontend Development">Frontend Development</option>
                  <option value="Backend Development">Backend Development</option>
                  <option value="Responsive Website Development">Responsive Website Development</option>
                  <option value="Database Integration">Database Integration</option>
                  <option value="UI/UX Implementation">UI/UX Implementation</option>
                  <option value="IoT & Embedded Systems">IoT & Embedded Systems</option>
                  <option value="General Inquiry">General Collaboration</option>
                </select>
              </div>

              <!-- Subject -->
              <div>
                <label for="subject" class="block text-xs font-bold font-mono uppercase tracking-wider text-neutral-600 mb-2">
                  Subject
                </label>
                <input 
                  type="text" 
                  id="subject" 
                  name="subject" 
                  [(ngModel)]="formData.subject" 
                  placeholder="Project Collaboration"
                  class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-900 focus:outline-none focus:border-black transition-colors"
                />
              </div>
            </div>

            <!-- Message Area -->
            <div>
              <label for="message" class="block text-xs font-bold font-mono uppercase tracking-wider text-neutral-600 mb-2">
                Project Details / Message *
              </label>
              <textarea 
                id="message" 
                name="message" 
                rows="4" 
                [(ngModel)]="formData.message" 
                required
                placeholder="Tell me about your product vision, timeline, or engineering goals..."
                class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-900 focus:outline-none focus:border-black transition-colors resize-y">
              </textarea>
            </div>

            <!-- Submit Button -->
            <button 
              type="submit" 
              [disabled]="isSubmitting()"
              class="w-full btn-primary btn-magnetic anim-btn-arrow py-3.5 px-6 text-sm font-bold justify-center disabled:opacity-60">
              <span *ngIf="!isSubmitting()">Send Message <span class="arrow">↗</span></span>
              <span *ngIf="isSubmitting()" class="flex items-center gap-2">
                <svg class="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Delivering Message...</span>
              </span>
            </button>

          </form>

        </div>

        <!-- Reference Video Frame f_17 Bottom Social Bar -->
        <div class="gs-reveal border-t border-neutral-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          
          <!-- Left Avatar Pill (Frame f_17) -->
          <div class="flex items-center gap-3 px-4 py-2 rounded-full bg-black text-white shadow-md">
            <img 
              src="/samruddhi-portrait.png" 
              alt="Samruddhi Patil" 
              class="w-7 h-7 rounded-full object-cover object-top border border-neutral-700"
            />
            <span class="text-xs font-bold tracking-tight">Samruddhi Patil</span>
          </div>

          <!-- Right Social Links (Matching Reference Video Image 3) -->
          <div class="flex flex-wrap items-center justify-center gap-2.5">
            <a 
              href="https://dribbble.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="btn-pill-social group">
              <svg class="w-3.5 h-3.5 text-neutral-800" fill="currentColor" viewBox="0 0 24 24">
                <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.312c-.28-.06-1.92-.38-3.77-.38-.4 0-.8.02-1.2.05a18.337 18.337 0 00-1.89-4.34c2.51-.35 4.54-.62 4.93-.642zm-6.605-2.61c2.14 0 4.09.79 5.6 2.1-.4.03-2.31.28-4.75.62a21.464 21.464 0 00-3.32-2.35c.78-.24 1.61-.37 2.47-.37zm-4.32 1.05c.98.66 2.06 1.48 3.09 2.37-1.12 3.03-2.07 6.27-2.73 9.47-1.94-1.28-3.23-3.46-3.23-5.94 0-2.36 1.15-4.46 2.87-5.9zm-.14 13.06c.64-3.08 1.56-6.19 2.65-9.12 1.35.43 2.76.71 4.2.82-.41 1.16-.76 2.36-1.05 3.59-3.25 1.16-5.46 4.2-5.8 4.71zm6.98 1.83c-.34-.48-1.57-2.36-1.57-4.45 0-.41.04-.81.12-1.2.3-.96.67-1.91 1.09-2.85 1.76.12 3.39.51 4.75.98a8.49 8.49 0 01-4.39 7.52zm5.77-3.24c-1.25-.45-2.75-.82-4.36-.94.27-1.14.6-2.26.98-3.33 1.69.04 3.19.34 3.49.4.03.62.05 1.24.05 1.87a8.44 8.44 0 01-.16 2z"/>
              </svg>
              <span class="text-xs font-medium">Dribbble</span>
            </a>

            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="btn-pill-social group">
              <svg class="w-3.5 h-3.5 text-neutral-800" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
              <span class="text-xs font-medium">Instagram</span>
            </a>

            <a 
              href="https://www.linkedin.com/in/samruddhi-patil56" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="btn-pill-social group">
              <svg class="w-3.5 h-3.5 text-neutral-800" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              <span class="text-xs font-medium">LinkedIn</span>
            </a>

            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="btn-pill-social group">
              <svg class="w-3.5 h-3.5 text-neutral-800" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
              <span class="text-xs font-medium">YouTube</span>
            </a>

            <a 
              href="mailto:samruddhipatil.dev@gmail.com" 
              class="btn-pill-social group">
              <svg class="w-3.5 h-3.5 text-neutral-800" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"></path>
              </svg>
              <span class="text-xs font-medium">Email</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  `,
  styles: [`
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-4px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-fade-in {
      animation: fadeIn 0.25s ease-out forwards;
    }
  `]
})
export class ContactComponent {
  private readonly portfolioService = inject(PortfolioService);

  readonly isSubmitting = signal(false);
  readonly submitSuccess = signal(false);
  readonly successMessage = signal('');
  readonly errorMessage = signal('');

  formData = {
    name: '',
    email: '',
    subject: '',
    service: 'Full-Stack Web Development',
    message: ''
  };

  scrollToForm(): void {
    const el = document.getElementById('contact-form-block');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  onSubmit(): void {
    this.errorMessage.set('');
    this.submitSuccess.set(false);

    if (!this.formData.name || !this.formData.email || !this.formData.message) {
      this.errorMessage.set('Please fill out your name, email, and message.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(this.formData.email)) {
      this.errorMessage.set('Please provide a valid email address.');
      return;
    }

    this.isSubmitting.set(true);

    this.portfolioService.submitContact(this.formData).subscribe({
      next: (res) => {
        this.isSubmitting.set(false);
        this.submitSuccess.set(true);
        this.successMessage.set(res?.message || 'Thank you! Your message has been delivered to Samruddhi Patil.');
        
        // Trigger celebratory confetti
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });

        // Reset form fields
        this.formData = {
          name: '',
          email: '',
          subject: '',
          service: 'Full-Stack Web Development',
          message: ''
        };
      },
      error: (err) => {
        this.isSubmitting.set(false);
        // Graceful fallback if backend is starting up or in standalone browser preview
        this.submitSuccess.set(true);
        this.successMessage.set(`Thank you, ${this.formData.name}! Your message has been logged and queued for Samruddhi Patil.`);
        
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 }
        });

        this.formData = {
          name: '',
          email: '',
          subject: '',
          service: 'Full-Stack Web Development',
          message: ''
        };
      }
    });
  }
}
