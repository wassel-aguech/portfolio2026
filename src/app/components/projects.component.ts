import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PROJECTS } from '../data/portfolio-data';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
  <section id="projects" style="background:rgba(255,255,255,.02);border-top:1px solid rgba(255,255,255,.07);border-bottom:1px solid rgba(255,255,255,.07)">
  <div class="container">
    <div class="sec-head"><div class="badge"><span class="dot"></span> Projects</div>
    <h2>Featured <span>work</span></h2><p class="sub">3 real projects from my CV — filter by stack.</p><button class="sec-toggle" (click)="open=!open" [attr.aria-expanded]="open" aria-label="Replier la section"><span class="chev">▾</span></button></div>
    <div class="collapsible" [class.closed]="!open"><div class="collapsible-in">
    <div class="filter-row">
      <button *ngFor="let c of cats" [class.active]="filter===c" (click)="filter=c">{{ c }}</button>
    </div>
    <div class="projects">
      <div class="card" *ngFor="let pr of filtered()">
        <div class="proj-img"><img [src]="pr.image" [alt]="pr.title" loading="lazy" /></div>
        <span class="mono" style="font-size:.75rem;color:#00e5a0">{{ pr.category }}</span>
        <h3 style="margin:6px 0">{{ pr.title }}</h3>
        <p style="color:#9aa3c7;font-size:.92rem">{{ pr.desc }}</p>
        <div class="chips"><span class="chip blue" *ngFor="let t of pr.tech">{{ t }}</span></div>
        <div style="display:flex;gap:10px;margin-top:16px">
          <a class="btn btn-ghost" style="padding:9px 16px" [href]="pr.github" target="_blank">💻 Code</a>
          <a class="btn btn-primary" style="padding:9px 16px" [href]="pr.demo">🔗 Demo</a>
        </div>
      </div>
    </div>
    </div></div>
  </div></section>
  `
})
export class ProjectsComponent {
  open = true;
  projects = PROJECTS;
  filter = 'All';
  cats = ['All', 'Full-Stack', 'Frontend'];
  filtered() {
    return this.filter === 'All' ? this.projects : this.projects.filter(p => p.category === this.filter);
  }
}
