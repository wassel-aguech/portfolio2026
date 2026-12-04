import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EXPERIENCE } from '../data/portfolio-data';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
  <section id="experience"><div class="container">
    <div class="sec-head"><div class="badge"><span class="dot"></span> Experience</div>
    <h2>My <span>journey</span></h2><button class="sec-toggle" (click)="open=!open" [attr.aria-expanded]="open" aria-label="Replier la section"><span class="chev">▾</span></button></div>
    <div class="collapsible" [class.closed]="!open"><div class="collapsible-in">
    <div class="timeline">
      <div class="card t" *ngFor="let e of exp">
        <span class="mono" style="color:#00e5a0;font-size:.82rem">{{ e.period }}</span>
        <h3 style="margin:6px 0">{{ e.role }}</h3>
        <p style="color:#9aa3c7">{{ e.desc }}</p>
        <div class="chips"><span class="chip" *ngFor="let t of e.tags">{{ t }}</span></div>
      </div>
    </div>
    </div></div>
  </div></section>
  `
})
export class ExperienceComponent { exp = EXPERIENCE; open = true; }
