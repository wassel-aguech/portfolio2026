import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PROFILE } from '../data/portfolio-data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
  <section id="about"><div class="container">
    <div class="sec-head"><div class="badge"><span class="dot"></span> About Me</div>
    <h2>Coding with <span>passion & precision</span></h2></div>
    <div class="grid2">
      <div class="card">
        <img *ngIf="photoOk" [src]="p.photo" alt="Wassel Aguech photo" class="profile-photo large" (error)="photoOk=false" />
        <div *ngIf="!photoOk" class="avatar">WA</div>
        <p style="color:#c6cdea">I'm <b>{{ p.name }}</b>, a {{ p.role }} based in {{ p.location }}. I specialize in <b style="color:#00e5a0">Java / Spring Boot</b> backends and <b style="color:#6cb8ff">Angular</b> frontends, with Docker for clean deployments.</p>
        <p style="color:#9aa3c7;margin-top:12px">I use AI-assisted development to ship faster without sacrificing quality: better tests, better docs, better UX. When I'm not coding, I'm learning system design or contributing to open source.</p>
        <div class="chips"><span class="chip">📍 {{ p.location }}</span><span class="chip blue">✉️ {{ p.email }}</span></div>
        <div class="about-btns">
          <a class="btn btn-primary" href="assets/CV_Wassel_Aguech_FR.pdf" download="CV_Wassel_Aguech_FR.pdf">Download CV 📄</a>
          <a class="btn btn-ghost" [href]="p.github" target="_blank">GitHub</a>
          <a class="btn btn-ghost" [href]="p.linkedin" target="_blank">LinkedIn</a>
        </div>
      </div>
      <div class="card">
        <h3 style="margin-bottom:14px">🛠️ What I do</h3>
        <div class="wido" style="display:grid;gap:12px">
          <div>🌐 <b>Frontend:</b> <span style="color:#9aa3c7">Angular, TypeScript, RxJS, responsive PWA</span></div>
          <div>⚙️ <b>Backend:</b> <span style="color:#9aa3c7">Spring Boot, REST, Security JWT, JPA</span></div>
          <div>🐳 <b>DevOps:</b> <span style="color:#9aa3c7">Docker, CI/CD, Nginx, Linux deploy</span></div>
          <div>🤖 <b>AI Workflow:</b> <span style="color:#9aa3c7">prompt engineering, code review, test gen</span></div>
        </div>
        <div class="skill-bar" style="margin-top:20px"><i style="width:92%"></i></div>
        <p class="mono" style="font-size:.8rem;color:#9aa3c7;margin-top:8px">clean code • solid principles • agile</p>
      </div>
    </div>
  </div></section>
  `
})
export class AboutComponent { p = PROFILE; photoOk = true; }
