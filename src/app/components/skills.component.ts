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
    <h2>Tech <span>arsenal</span></h2><p class="sub">Battle-tested tools I use daily.</p></div>
    <div class="skills-grid">
      <div class="card" *ngFor="let s of skills">
        <div style="font-size:1.8rem">{{ s.icon }}</div>
        <b>{{ s.name }}</b>
        <div class="skill-bar"><i [style.width.%]="s.level"></i></div>
        <p class="mono" style="font-size:.8rem;color:#00e5a0;margin-top:6px">{{ s.level }}%</p>
      </div>
    </div>
  </div></section>
  `
})
export class SkillsComponent { skills = SKILLS; }
