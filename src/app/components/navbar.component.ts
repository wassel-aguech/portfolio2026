<<<<<<< HEAD
import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
=======
import { Component, HostListener, OnDestroy, OnInit, inject } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { Router } from '@angular/router';
>>>>>>> 0151370 (new commit)
import { PROFILE } from '../data/portfolio-data';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
<<<<<<< HEAD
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
=======
  <header class="nb" [class.scrolled]="scrolled || menuOpen">
    <div class="nb-in">
      <a class="nb-logo" href="#home" (click)="goTo($event, 'home')">
        wassel<span>.</span>dev
      </a>

      <nav class="nb-links" aria-label="Main navigation">
        <a *ngFor="let s of sections"
           [href]="'#' + s.id"
           [class.active]="active === s.id"
           (click)="goTo($event, s.id)">{{ s.label }}</a>
      </nav>

      <div class="nb-actions">
        <a class="nb-social" [href]="p.github" target="_blank" rel="noopener">GitHub</a>
        <a class="nb-social" [href]="p.linkedin" target="_blank" rel="noopener">LinkedIn</a>
        <a class="nb-cta" href="#contact" (click)="goTo($event, 'contact')">Hire Me</a>

        <button type="button" class="nb-burger"
                [class.open]="menuOpen"
                (click)="toggleMenu()"
                [attr.aria-expanded]="menuOpen"
                aria-controls="nb-menu"
                [attr.aria-label]="menuOpen ? 'Close menu' : 'Open menu'">
          <span></span><span></span><span></span>
        </button>
>>>>>>> 0151370 (new commit)
      </div>
    </div>
  </header>

  <div class="nb-overlay" [class.open]="menuOpen" (click)="closeMenu()"></div>

  <nav id="nb-menu" class="nb-menu" [class.open]="menuOpen" aria-label="Mobile navigation">
    <a *ngFor="let s of sections; let i = index"
       class="nb-item"
       [href]="'#' + s.id"
       [class.active]="active === s.id"
       [style.transition-delay]="menuOpen ? (i * 40) + 'ms' : '0ms'"
       (click)="goTo($event, s.id)">
      <small>0{{ i + 1 }}</small>
      <span>{{ s.label }}</span>
      <i aria-hidden="true">→</i>
    </a>

    <div class="nb-menu-foot">
      <a [href]="p.github" target="_blank" rel="noopener">&lt;/&gt; GitHub</a>
      <a [href]="p.linkedin" target="_blank" rel="noopener">in · LinkedIn</a>
    </div>
  </nav>
  `,
  styles: [`
    /* sticky : le header reste en haut sans recouvrir le contenu */
    :host { display: block; position: sticky; top: 0; z-index: 1000; --accent: #00e5a0; --accent-2: #00b8ff; --bg: 10, 14, 26; --h: 68px; }

    * { box-sizing: border-box; }
    a { text-decoration: none; }

    .nb {
      position: relative; z-index: 1002;
      background: rgba(var(--bg), .6);
      border-bottom: 1px solid transparent;
      backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
      transition: background .25s, border-color .25s, box-shadow .25s;
    }
    .nb.scrolled {
      background: rgba(var(--bg), .94);
      border-bottom-color: rgba(255,255,255,.08);
      box-shadow: 0 8px 30px rgba(0,0,0,.3);
    }
    .nb-in {
      max-width: 1200px; height: var(--h); margin: 0 auto; padding: 0 24px;
      display: flex; align-items: center; justify-content: space-between; gap: 16px;
    }
    .nb-logo { font-size: 1.25rem; font-weight: 800; letter-spacing: -.02em; color: #fff; white-space: nowrap; }
    .nb-logo span { color: var(--accent); }

    .nb-links { display: flex; gap: 26px; }
    .nb-links a {
      position: relative; padding: 8px 0;
      font-size: .93rem; font-weight: 500; color: #a7b0c4; transition: color .2s;
    }
    .nb-links a::after {
      content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 2px;
      background: linear-gradient(90deg, var(--accent), var(--accent-2));
      transform: scaleX(0); transition: transform .25s;
    }
    .nb-links a:hover, .nb-links a.active { color: #fff; }
    .nb-links a:hover::after, .nb-links a.active::after { transform: scaleX(1); }

    .nb-actions { display: flex; align-items: center; gap: 10px; }
    .nb-social, .nb-cta {
      display: inline-flex; align-items: center; height: 40px; padding: 0 14px;
      border-radius: 10px; font-size: .86rem; font-weight: 600; white-space: nowrap;
    }
    .nb-social { color: #e6e9f2; border: 1px solid rgba(255,255,255,.1); background: rgba(255,255,255,.04); }
    .nb-social:hover { border-color: var(--accent); }
    .nb-cta { color: #06121a; background: linear-gradient(135deg, var(--accent), var(--accent-2)); }

    .nb-burger {
      display: none; position: relative; width: 42px; height: 42px; padding: 0; cursor: pointer;
      border-radius: 10px; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.05);
    }
    .nb-burger span {
      position: absolute; left: 11px; width: 18px; height: 2px; border-radius: 2px;
      background: #fff; transition: transform .25s, opacity .2s, top .25s;
    }
    .nb-burger span:nth-child(1) { top: 13px; }
    .nb-burger span:nth-child(2) { top: 19px; }
    .nb-burger span:nth-child(3) { top: 25px; }
    .nb-burger.open span:nth-child(1) { top: 19px; transform: rotate(45deg); }
    .nb-burger.open span:nth-child(2) { opacity: 0; }
    .nb-burger.open span:nth-child(3) { top: 19px; transform: rotate(-45deg); }

    .nb-overlay, .nb-menu { display: none; }

    @media (max-width: 1100px) {
      .nb-links, .nb-social { display: none; }
      .nb-burger { display: block; }
      .nb-in { padding: 0 16px; }

      .nb-overlay {
        display: block; position: fixed; inset: 0; z-index: 1000;
        background: rgba(0,0,0,.6); opacity: 0; visibility: hidden;
        transition: opacity .25s, visibility .25s;
      }
      .nb-overlay.open { opacity: 1; visibility: visible; }

      .nb-menu {
        display: flex; flex-direction: column; gap: 4px;
        position: fixed; top: var(--h); left: 0; right: 0; z-index: 1001;
        max-height: calc(100vh - var(--h)); max-height: calc(100dvh - var(--h));
        overflow-y: auto; padding: 12px 16px 20px;
        background: rgb(var(--bg));
        border-bottom: 1px solid rgba(255,255,255,.1);
        border-radius: 0 0 20px 20px;
        box-shadow: 0 24px 50px rgba(0,0,0,.5);
        opacity: 0; visibility: hidden; transform: translateY(-12px);
        transition: opacity .25s, transform .25s, visibility .25s;
      }
      .nb-menu.open { opacity: 1; visibility: visible; transform: none; }

      .nb-item {
        display: flex; align-items: center; gap: 14px; min-height: 50px; padding: 0 14px;
        border-radius: 12px; border: 1px solid transparent;
        color: #e6e9f2; font-size: 1rem; font-weight: 600;
        opacity: 0; transform: translateX(-10px);
        transition: opacity .25s, transform .25s, background .2s;
      }
      .nb-menu.open .nb-item { opacity: 1; transform: none; }
      .nb-item small { font-family: monospace; color: var(--accent); }
      .nb-item span { flex: 1; }
      .nb-item i { font-style: normal; color: #6b7590; }
      .nb-item.active { background: rgba(0,229,160,.1); border-color: rgba(0,229,160,.25); }
      .nb-item.active i { color: var(--accent); }

      .nb-menu-foot {
        display: grid; grid-template-columns: 1fr 1fr; gap: 10px;
        margin-top: 10px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,.08);
      }
      .nb-menu-foot a {
        display: flex; justify-content: center; align-items: center; height: 46px;
        border-radius: 12px; border: 1px solid rgba(255,255,255,.1);
        color: #fff; font-weight: 600; font-size: .9rem;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      * { transition: none !important; }
    }
  `]
})
export class NavbarComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  private doc = inject(DOCUMENT);

  p = PROFILE;
<<<<<<< HEAD
  isOpen = false;
  scrolled = false;
  @HostListener('window:scroll') onScroll() { this.scrolled = window.scrollY > 24; }
  toggle() { this.isOpen = !this.isOpen; }
  close() { this.isOpen = false; }
}
=======
  menuOpen = false;
  scrolled = false;
  active = '';

  sections = [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
  ];

  ngOnInit() {
    this.onScroll();
  }

  ngOnDestroy() {
    this.closeMenu();
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
    this.doc.body.style.overflow = this.menuOpen ? 'hidden' : '';
  }

  closeMenu() {
    this.menuOpen = false;
    this.doc.body.style.overflow = '';
  }

  async goTo(event: Event, id: string) {
    event.preventDefault();
    this.closeMenu();

    // Depuis une autre page (ex. détail d'article) : revenir d'abord à l'accueil
    if (!this.doc.getElementById(id)) {
      await this.router.navigateByUrl('/');
    }

    setTimeout(() => {
      const el = this.doc.getElementById(id);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - 68;
      window.scrollTo({ top: id === 'home' ? 0 : top, behavior: 'smooth' });
    }, 50);
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled = window.scrollY > 10;

    let current = '';
    for (const s of this.sections) {
      const el = this.doc.getElementById(s.id);
      if (el && el.getBoundingClientRect().top <= 140) current = s.id;
    }
    this.active = current;
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.closeMenu();
  }

  @HostListener('window:resize')
  onResize() {
    if (window.innerWidth > 1100 && this.menuOpen) this.closeMenu();
  }
}
>>>>>>> 0151370 (new commit)
