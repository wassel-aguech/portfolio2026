import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { POSTS } from '../data/portfolio-data';

@Component({
  selector: 'app-article-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <section style="padding:120px 0 60px;min-height:80vh">
    <div class="container" style="max-width:800px">
      <ng-container *ngIf="article; else notFound">
        <a routerLink="/" fragment="blog" style="color:#00e5a0;font-weight:700;text-decoration:none">← Back to articles</a>
        <div style="font-size:3.5rem;margin:20px 0 10px">{{ article.emoji }}</div>
        <span class="chip purple" style="display:inline-block">{{ article.tag }}</span>
        <h1 style="margin:14px 0;font-size:2.2rem;line-height:1.2">{{ article.title }}</h1>
        <p class="mono" style="color:#9aa3c7;font-size:.9rem">{{ article.date }} • {{ article.read }} read</p>
        <p style="color:#c5cbe8;font-size:1.1rem;margin:18px 0;padding:16px;border-left:3px solid #00e5a0;background:rgba(0,229,160,.07);border-radius:0 12px 12px 0">
          {{ article.excerpt }}
        </p>
        <article style="display:grid;gap:16px;margin-top:20px">
          <p *ngFor="let p of article.content" style="color:#d6dbee;line-height:1.8;font-size:1.02rem">{{ p }}</p>
        </article>

        <hr style="margin:40px 0;border:none;border-top:1px solid rgba(255,255,255,.1)" />
        <h3 style="margin-bottom:16px">Other articles</h3>
        <div class="posts" style="display:grid;gap:16px">
          <div class="card" *ngFor="let b of others">
            <div style="font-size:2rem">{{ b.emoji }}</div>
            <h4 style="margin:8px 0">{{ b.title }}</h4>
            <a [routerLink]="['/article', b.slug]" style="color:#00e5a0;font-weight:700;text-decoration:none">Read article →</a>
          </div>
        </div>
      </ng-container>
      <ng-template #notFound>
        <h2>Article not found</h2>
        <p style="color:#9aa3c7">This article does not exist or has been moved.</p>
        <a routerLink="/" style="color:#00e5a0;font-weight:700;text-decoration:none">← Back to home</a>
      </ng-template>
    </div>
  </section>
  `
})
export class ArticleDetailsComponent {
  private route = inject(ActivatedRoute);
  article = POSTS.find(p => p.slug === this.route.snapshot.paramMap.get('slug'));
  others = POSTS.filter(p => p.slug !== this.route.snapshot.paramMap.get('slug')).slice(0, 2);
}
