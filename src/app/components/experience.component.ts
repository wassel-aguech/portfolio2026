import { TranslationService } from '../i18n/translation.service';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EXPERIENCE } from '../data/portfolio-data';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  template: `
  <section id="experience"><div class="container">
    <div class="sec-head"><div class="badge"><span class="dot"></span> {{ ui().experience.eyebrow }}</div>
    <h2>{{ ui().experience.title }} <span>{{ ui().experience.titleAccent }}</span></h2><button class="sec-toggle" (click)="open=!open" [attr.aria-expanded]="open" [attr.aria-label]="ui().common.collapse"><span class="chev">▾</span></button></div>
    <div class="collapsible" [class.closed]="!open"><div class="collapsible-in">
    <div class="timeline">
      <div class="card t" *ngFor="let e of exp">
        <span class="mono" style="color:#00e5a0;font-size:.82rem">{{ i18n.l(e.period) }}</span>
        <h3 style="margin:6px 0">{{ i18n.l(e.role) }}</h3>
        <p style="color:#9aa3c7">{{ i18n.l(e.desc) }}</p>
        <div class="chips"><span class="chip" *ngFor="let t of e.tags">{{ t }}</span></div>
      </div>
    </div>
    </div></div>
  </div></section>
  `
})
export class ExperienceComponent {
  readonly i18n = inject(TranslationService);
  readonly ui = this.i18n.ui;
 exp = EXPERIENCE; open = true; }
