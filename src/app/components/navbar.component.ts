import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PROFILE } from '../data/portfolio-data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
  <nav class="top" [class.scrolled]="scrolled">
    <div class="container nav-in">
      <a class="logo" href="#home" (click)="close()">&lt;wassel<span style="color:#00e5a0">.</span><b>dev</b> /&gt;</a>
      <div class="links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#blog">Blog</a>
        <a href="#contact">Contact</a>
      </div>
      <div class="nav-actions">
        <a [href]="p.github" target="_blank" rel="noopener" class="btn btn-ghost hide-mobile" aria-label="GitHub" style="padding:9px 14px">💻</a>
        <a [href]="p.linkedin" target="_blank" rel="noopener" class="btn btn-ghost hide-mobile" aria-label="LinkedIn" style="padding:9px 14px">💼</a>
        <a class="btn btn-primary" href="#contact" (click)="close()">Hire Me 🚀</a>
        <button class="burger" (click)="toggle()" [attr.aria-expanded]="isOpen" aria-label="Menu">
          <span *ngIf="!isOpen">☰</span><span *ngIf="isOpen">✕</span>
        </button>
      </div>
    </div>
    <div class="mobile-menu" [class.open]="isOpen">
      <a class="mlink" href="#about" (click)="close()">About</a>
      <a class="mlink" href="#skills" (click)="close()">Skills</a>
      <a class="mlink" href="#experience" (click)="close()">Experience</a>
      <a class="mlink" href="#projects" (click)="close()">Projects</a>
      <a class="mlink" href="#blog" (click)="close()">Blog</a>
      <a class="mlink" href="#contact" (click)="close()">Contact</a>
      <div class="mobile-cta">
        <a [href]="p.github" target="_blank" rel="noopener" class="btn btn-ghost">💻 GitHub</a>
        <a [href]="p.linkedin" target="_blank" rel="noopener" class="btn btn-ghost">💼 LinkedIn</a>
      </div>
    </div>
  </nav>
  `
})
export class NavbarComponent {
  p = PROFILE;
  isOpen = false;
  scrolled = false;
  @HostListener('window:scroll') onScroll() { this.scrolled = window.scrollY > 24; }
  toggle() { this.isOpen = !this.isOpen; }
  close() { this.isOpen = false; }
}
