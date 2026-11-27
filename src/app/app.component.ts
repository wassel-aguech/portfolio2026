import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar.component';
import { HeroComponent } from './components/hero.component';
import { AboutComponent } from './components/about.component';
import { SkillsComponent } from './components/skills.component';
import { ExperienceComponent } from './components/experience.component';
import { ProjectsComponent } from './components/projects.component';
import { TestimonialsComponent } from './components/testimonials.component';
import { BlogComponent } from './components/blog.component';
import { ContactComponent } from './components/contact.component';
import { FooterComponent } from './components/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent, HeroComponent, AboutComponent, SkillsComponent,
    ExperienceComponent, ProjectsComponent, TestimonialsComponent,
    BlogComponent, ContactComponent, FooterComponent
  ],
  template: `
    <app-navbar />
    <main>
      <app-hero />
      <app-about />
      <app-skills />
      <app-experience />
      <app-projects />
      <app-testimonials />
      <app-blog />
      <app-contact />
    </main>
    <app-footer />
  `
})
export class AppComponent {}
