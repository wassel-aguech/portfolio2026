import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PROFILE } from '../data/portfolio-data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
  <nav class="top">
    <div class="container nav-in">
      <a class="logo" href="#home">&lt;wassel<span style="color:#00e5a0">.</span><b>dev</b> /&gt;</a>
      <div class="links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#blog">Blog</a>
        <a href="#contact">Contact</a>
      </div>
      <div style="display:flex;gap:10px;align-items:center">
        <a [href]="p.github" target="_blank" class="btn btn-ghost" style="padding:9px 14px">💻</a>
        <a [href]="p.linkedin" target="_blank" class="btn btn-ghost" style="padding:9px 14px">💼</a>
        <a class="btn btn-primary" style="padding:9px 18px" href="#contact">Hire Me 🚀</a>
      </div>
    </div>
  </nav>
  `
})
export class NavbarComponent {
  p = PROFILE;
}
