import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { POSTS } from '../data/portfolio-data';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <section id="blog" style="background:rgba(255,255,255,.02);border-top:1px solid rgba(255,255,255,.07);border-bottom:1px solid rgba(255,255,255,.07)">
  <div class="container">
    <div class="sec-head"><div class="badge"><span class="dot"></span> Blog</div>
    <h2>Latest <span>articles</span></h2><p class="sub">I share what I learn about Java, Angular & AI.</p></div>
    <div class="posts">
      <div class="card" *ngFor="let b of posts">
        <div style="font-size:2.4rem">{{ b.emoji }}</div>
        <span class="chip purple" style="margin-top:12px;display:inline-block">{{ b.tag }}</span>
        <h3 style="margin:10px 0">{{ b.title }}</h3>
        <p class="mono" style="color:#9aa3c7;font-size:.82rem">{{ b.date }} • {{ b.read }} read</p>
        <p style="color:#9aa3c7;font-size:.9rem;margin-top:8px">{{ b.excerpt }}</p>
        <a [routerLink]="['/article', b.slug]" style="color:#00e5a0;font-weight:700;text-decoration:none;display:inline-block;margin-top:10px">Read article →</a>
      </div>
    </div>
  </div></section>
  `
})
export class BlogComponent { posts = POSTS; }
