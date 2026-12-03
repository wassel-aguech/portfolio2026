import { Component, HostListener, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { POSTS, BlogPost } from '../data/portfolio-data';
import { TranslationService } from '../i18n/translation.service';

@Component({
  selector: 'app-article-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <section style="padding:120px 0 60px;min-height:80vh">
    <div class="container" style="max-width:800px">
      <ng-container *ngIf="article; else notFound">
        <a routerLink="/" fragment="blog" style="color:#00e5a0;font-weight:700;text-decoration:none">{{ ui().article.backToArticles }}</a>
        <div style="font-size:3.5rem;margin:20px 0 10px">{{ article.emoji }}</div>
        <span class="chip purple" style="display:inline-block">{{ article.tag }}</span>
        <h1 style="margin:14px 0;font-size:2.2rem;line-height:1.2">{{ i18n.l(article.title) }}</h1>
        <p class="mono" style="color:#9aa3c7;font-size:.9rem">{{ article.date }} • {{ i18n.l(article.read) }}</p>
        <p style="color:#c5cbe8;font-size:1.1rem;margin:18px 0;padding:16px;border-left:3px solid #00e5a0;background:rgba(0,229,160,.07);border-radius:0 12px 12px 0">
          {{ i18n.l(article.excerpt) }}
        </p>
        <article style="display:grid;gap:16px;margin-top:20px">
          <p *ngFor="let p of localizedContent" style="color:#d6dbee;line-height:1.8;font-size:1.02rem">{{ p }}</p>
        </article>

        <!-- Share -->
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:32px;padding:16px;border:1px solid rgba(255,255,255,.1);border-radius:12px;background:rgba(255,255,255,.02)">
          <b style="margin-right:4px">{{ ui().article.share }}</b>
          <a [href]="shareX" target="_blank" rel="noopener" class="btn btn-ghost" style="padding:8px 14px;text-decoration:none">𝕏</a>
          <a [href]="shareLinkedIn" target="_blank" rel="noopener" class="btn btn-ghost" style="padding:8px 14px;text-decoration:none">in</a>
          <a [href]="shareWhatsApp" target="_blank" rel="noopener" class="btn btn-ghost" style="padding:8px 14px;text-decoration:none">WhatsApp</a>
          <button (click)="copyLink()" class="btn btn-ghost" style="padding:8px 14px;cursor:pointer">🔗 {{ ui().article.copyLink }}</button>
          <span *ngIf="copied" style="color:#00e5a0;font-size:.85rem">✓ {{ ui().article.copied }}</span>
        </div>

        <hr style="margin:40px 0;border:none;border-top:1px solid rgba(255,255,255,.1)" />
        <h3 style="margin-bottom:16px">{{ ui().article.otherArticles }}</h3>
        <div class="posts" style="display:grid;gap:16px">
          <div class="card" *ngFor="let b of others">
            <div style="font-size:2rem">{{ b.emoji }}</div>
            <h4 style="margin:8px 0">{{ i18n.l(b.title) }}</h4>
            <a [routerLink]="['/article', b.slug]" style="color:#00e5a0;font-weight:700;text-decoration:none">{{ ui().blog.readArticle }}</a>
          </div>
        </div>
      </ng-container>
      <ng-template #notFound>
        <h2>{{ ui().article.notFoundTitle }}</h2>
        <p style="color:#9aa3c7">{{ ui().article.notFoundText }}</p>
        <a routerLink="/" style="color:#00e5a0;font-weight:700;text-decoration:none">{{ ui().article.backToHome }}</a>
      </ng-template>
    </div>
  </section>

  <!-- Back to top auto -->
  <button *ngIf="showTop" (click)="scrollTop()" [attr.aria-label]="ui().article.backToTop"
    style="position:fixed;right:22px;bottom:22px;width:48px;height:48px;border-radius:50%;border:1px solid rgba(0,229,160,.4);background:#0b1020;color:#00e5a0;font-size:1.3rem;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.4);z-index:50">↑</button>
  `
})
export class ArticleDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  readonly i18n = inject(TranslationService);
  readonly ui = this.i18n.ui;

  article: BlogPost | undefined;
  others: BlogPost[] = [];
  copied = false;
  showTop = false;

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug');
      this.article = POSTS.find(p => p.slug === slug);
      this.others = POSTS.filter(p => p.slug !== slug).slice(0, 2);
      this.copied = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  get localizedContent(): string[] {
    if (!this.article) return [];
    const locale = this.i18n.locale();
    return this.article.content[locale];
  }

  get pageUrl(): string {
    return typeof location !== 'undefined' ? location.href : '';
  }

  get shareX(): string {
    return `https://twitter.com/intent/tweet?url=${encodeURIComponent(this.pageUrl)}&text=${encodeURIComponent(this.article ? this.i18n.l(this.article.title) : '')}`;
  }

  get shareLinkedIn(): string {
    return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(this.pageUrl)}`;
  }

  get shareWhatsApp(): string {
    return `https://wa.me/?text=${encodeURIComponent((this.article ? this.i18n.l(this.article.title) + ' ' : '') + this.pageUrl)}`;
  }

  async copyLink(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.pageUrl);
      this.copied = true;
      setTimeout(() => (this.copied = false), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = this.pageUrl;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      this.copied = true;
      setTimeout(() => (this.copied = false), 2000);
    }
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.showTop = window.scrollY > 400;
  }

  scrollTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
