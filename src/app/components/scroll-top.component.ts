import { TranslationService } from '../i18n/translation.service';
import { Component, HostListener, inject } from '@angular/core';

@Component({
  selector: 'app-scroll-top',
  standalone: true,
  template: `
    <button type="button" class="to-top" [class.show]="visible" (click)="toTop()"
            [attr.aria-label]="ui().footer.backToTop" [title]="ui().footer.backToTop">
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
           stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  `,
  styles: [`
    .to-top {
      position: fixed; right: 20px; bottom: calc(20px + env(safe-area-inset-bottom, 0px)); z-index: 900;
      width: 48px; height: 48px; padding: 0; border: 0; border-radius: 50%; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      color: #06121a; background: linear-gradient(135deg, #00e5a0, #00b8ff);
      box-shadow: 0 8px 24px rgba(0, 229, 160, .35);
      opacity: 0; visibility: hidden; transform: translateY(16px);
      transition: opacity .25s, transform .25s, visibility .25s;
    }
    .to-top.show { opacity: 1; visibility: visible; transform: none; }
    .to-top:hover { transform: translateY(-3px); }
  `]
})
export class ScrollTopComponent {
  readonly i18n = inject(TranslationService);
  readonly ui = this.i18n.ui;

  visible = false;

  @HostListener('window:scroll')
  onScroll() {
    this.visible = window.scrollY > 300;
  }

  toTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
