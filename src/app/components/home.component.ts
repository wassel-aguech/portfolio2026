import { Component } from '@angular/core';
import { HeroComponent } from './hero.component';
import { AboutComponent } from './about.component';
import { SkillsComponent } from './skills.component';
import { ExperienceComponent } from './experience.component';
import { ProjectsComponent } from './projects.component';
import { BlogComponent } from './blog.component';
import { ContactComponent } from './contact.component';
import { EducationComponent } from './education.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent, AboutComponent, SkillsComponent,
    ExperienceComponent, ProjectsComponent, EducationComponent,
    BlogComponent, ContactComponent
  ],
  template: `
    <main>
      <app-hero />
      <app-about />
      <app-skills />
      <app-experience />
      <app-projects />
      <app-education />
      <app-blog />
      <app-contact />
    </main>
  `
})
export class HomeComponent {}
