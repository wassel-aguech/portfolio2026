import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { POSTS } from '../data/portfolio-data';
import { TranslationService } from '../i18n/translation.service';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <section id="blog" style="background:rgba(255,255,255,.02);border-top:1px solid rgba(255,255,255,.07);border-bottom:1px solid rgba(255,255,255,.07)">
  <div class="container">
    <div class="sec-head"><div class="badge"><span class="dot"></span> {{ ui().blog.eyebrow }}</div>
    <h2>{{ ui().blog.title }} <span>{{ ui().blog.titleAccent }}</span></h2><p class="sub">{{ ui().blog.subtitle }}</p><button class="sec-toggle" (click)="open=!open" [attr.aria-expanded]="open" [attr.aria-label]="ui().common.collapse"><span class="chev">▾</span></button></div>
    <div class="collapsible" [class.closed]="!open"><div class="collapsible-in">
    <div class="posts">
      <div class="card" *ngFor="let b of posts">
        <div style="font-size:2.4rem">{{ b.emoji }}</div>
        <span class="chip purple" style="margin-top:12px;display:inline-block">{{ i18n.l(b.tag) }}</span>
        <h3 style="margin:10px 0">{{ i18n.l(b.title) }}</h3>
        <p class="mono" style="color:#9aa3c7;font-size:.82rem">{{ i18n.l(b.date) }} • {{ i18n.l(b.read) }}</p>
        <p style="color:#9aa3c7;font-size:.9rem;margin-top:8px">{{ i18n.l(b.excerpt) }}</p>
        <a [routerLink]="['/article', b.slug]" style="color:#00e5a0;font-weight:700;text-decoration:none;display:inline-block;margin-top:10px">{{ ui().blog.readArticle }}</a>
      </div>
    </div>
    </div></div>
  </div></section>
  `
})
export class BlogComponent {
  open = true;
  posts = POSTS;
  readonly i18n = inject(TranslationService);
  readonly ui = this.i18n.ui;
}
