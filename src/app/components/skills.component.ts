import { TranslationService } from '../i18n/translation.service';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SKILLS } from '../data/portfolio-data';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
  <section id="skills" style="background:rgba(255,255,255,.02);border-top:1px solid rgba(255,255,255,.07);border-bottom:1px solid rgba(255,255,255,.07)">
  <div class="container">
    <div class="sec-head"><div class="badge"><span class="dot"></span> {{ ui().skills.eyebrow }}</div>
    <h2>{{ ui().skills.title }} <span>{{ ui().skills.titleAccent }}</span></h2><p class="sub">{{ ui().skills.subtitle }}</p><button class="sec-toggle" (click)="secOpen=!secOpen" [attr.aria-expanded]="secOpen" [attr.aria-label]="ui().common.collapse"><span class="chev">▾</span></button></div>
    <div class="collapsible" [class.closed]="!secOpen"><div class="collapsible-in">
    <div class="skills-grid limit-mobile" [class.expanded]="showAll">
      <div class="card" *ngFor="let s of skills">
        <div style="font-size:1.8rem">{{ s.icon }}</div>
        <b>{{ i18n.l(s.name) }}</b>
        <div class="skill-bar"><i [style.width.%]="s.level"></i></div>
        <p class="mono" style="font-size:.8rem;color:#00e5a0;margin-top:6px">{{ s.level }}%</p>
      </div>
    </div>
    <button class="btn btn-ghost show-more" (click)="showAll=!showAll">{{ showAll ? ui().common.showLess : ui().common.showMore }}</button>
    </div></div>
  </div></section>
  `
})
export class SkillsComponent {
  readonly i18n = inject(TranslationService);
  readonly ui = this.i18n.ui;
 skills = SKILLS; showAll = false; secOpen = true; }
