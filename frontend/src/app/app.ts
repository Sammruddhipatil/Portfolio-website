import { Component, OnDestroy, inject, afterNextRender } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroComponent } from './components/hero/hero.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ServicesComponent } from './components/services/services.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { EducationComponent } from './components/education/education.component';
import { AchievementsComponent } from './components/achievements/achievements.component';
import { AboutComponent } from './components/about/about.component';
import { LanguagesComponent } from './components/languages/languages.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { PortfolioService } from './services/portfolio.service';
import { initProAnimations } from './pro-animations';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroComponent,
    ProjectsComponent,
    SkillsComponent,
    ServicesComponent,
    ExperienceComponent,
    EducationComponent,
    AchievementsComponent,
    AboutComponent,
    LanguagesComponent,
    ContactComponent,
    FooterComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnDestroy {
  private readonly portfolioService = inject(PortfolioService);
  readonly floatingPreview = this.portfolioService.floatingPreview;
  private cleanupAnimations?: () => void;

  constructor() {
    afterNextRender(() => {
      this.cleanupAnimations = initProAnimations(() => {
        this.portfolioService.heroAnimationDone.set(true);
      });
    });
  }

  ngOnDestroy(): void {
    this.cleanupAnimations?.();
  }
}
