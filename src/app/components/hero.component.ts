import { Component } from '@angular/core';
import { PROFILE } from '../data/portfolio-data';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
  <header class="hero container" id="home">
    <div class="hero-card">
      <div>
        <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
          <img [src]="p.photo" alt="Wassel Aguech" class="profile-photo" onerror="this.style.display='none'" />
          <div class="badge"><span class="dot"></span> Available for freelance & full-time</div>
        </div>
        <p class="mono" style="color:#00e5a0;margin:18px 0 8px">👋 Hello, I'm</p>
        <h1>{{ p.name }}<br><span class="grad">{{ p.role }}</span></h1>
        <p class="sub" style="margin:18px 0">{{ p.tagline }}. I build fast, secure & scalable web apps — from REST APIs to pixel-perfect Angular UIs, shipped with Docker.</p>
        <div class="hero-btns">
          <a class="btn btn-primary" href="#projects">View My Work →</a>
          <a class="btn btn-ghost" href="#contact">📩 Contact Me</a>
        </div>
        <div class="hero-btns split social" style="margin-top:12px">
          <a class="btn btn-ghost" style="padding:9px 16px" [href]="p.github" target="_blank" rel="noopener" aria-label="GitHub">💻 <span class="blabel">GitHub</span></a>
          <a class="btn btn-ghost" style="padding:9px 16px" [href]="p.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn">💼 <span class="blabel">LinkedIn</span></a>
          <a class="btn btn-ghost hero-mail" style="padding:9px 16px" [href]="'mailto:'+p.email" aria-label="Email">✉️ <span class="blabel">{{ p.email }}</span></a>
        </div>
        <div class="chips">
          <span class="chip">☕ Java</span>
          <span class="chip blue">🌱 Spring Boot</span>
          <span class="chip purple">🅰️ Angular</span>
          <span class="chip orange">🐳 Docker</span>
          <span class="chip">🤖 AI-Assisted</span>
        </div>
      </div>
      <div>
      <button class="btn btn-ghost code-toggle" (click)="codeOpen=!codeOpen" [attr.aria-expanded]="codeOpen">{{ codeOpen ? 'Masquer le code ▲' : 'Voir le code ▼' }}</button>
      <div class="collapsible" [class.closed]="!codeOpen"><div class="collapsible-in">
      <div class="code-win">
        <div class="code-head"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i></div>
        <pre><span class="c-c">// full-stack developer profile</span>
<span class="c-k">const</span> <span class="c-f">developer</span> = &#123;
  name: <span class="c-s">'Wassel Aguech'</span>,
  stack: [<span class="c-s">'Java'</span>, <span class="c-s">'Spring Boot'</span>, <span class="c-s">'Angular'</span>,],
  dockerized: <span class="c-k">true</span>,
  aiPowered: <span class="c-k">true</span>,
  hireable: <span class="c-f">function</span>() &#123;
    <span class="c-k">return</span> <span class="c-s">'2x faster delivery 🚀'</span>;
  &#125;
&#125;;</pre>
      </div>
      </div></div>
      </div>
    </div>
    <div class="kpi-row">
      <div class="card kpi"><strong>2+ yrs</strong><span>Experience</span></div>
      <div class="card kpi"><strong>20+ 🚀</strong><span>Projects built</span></div>
      <div class="card kpi"><strong>15+ 😊</strong><span>Happy clients</span></div>
      <div class="card kpi"><strong>∞ ☕</strong><span>Coffee consumed</span></div>
    </div>
  </header>
  `
})
export class HeroComponent { p = PROFILE; codeOpen = typeof window !== 'undefined' ? window.innerWidth > 640 : true; }
