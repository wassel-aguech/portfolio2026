import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SKILLS } from '../data/portfolio-data';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  template: `
  <section id="skills" style="background:rgba(255,255,255,.02);border-top:1px solid rgba(255,255,255,.07);border-bottom:1px solid rgba(255,255,255,.07)">
  <div class="container">
    <div class="sec-head"><div class="badge"><span class="dot"></span> Skills</div>
    <h2>Tech <span>arsenal</span></h2><p class="sub">Battle-tested tools I use daily.</p><button class="sec-toggle" (click)="secOpen=!secOpen" [attr.aria-expanded]="secOpen" aria-label="Replier la section"><span class="chev">▾</span></button></div>
    <div class="collapsible" [class.closed]="!secOpen"><div class="collapsible-in">
    <div class="skills-grid limit-mobile" [class.expanded]="showAll">
      <div class="card" *ngFor="let s of skills">
        <div style="font-size:1.8rem">{{ s.icon }}</div>
        <b>{{ s.name }}</b>
        <div class="skill-bar"><i [style.width.%]="s.level"></i></div>
        <p class="mono" style="font-size:.8rem;color:#00e5a0;margin-top:6px">{{ s.level }}%</p>
      </div>
    </div>
    <button class="btn btn-ghost show-more" (click)="showAll=!showAll">{{ showAll ? 'Voir moins ▲' : 'Voir plus ▼' }}</button>
    </div></div>
  </div></section>
  `
})
export class SkillsComponent { skills = SKILLS; showAll = false; secOpen = true; }
