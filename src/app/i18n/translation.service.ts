import { computed, inject, Injectable, signal } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Locale, Localized } from './locale';
import { UI } from './translations';

const STORAGE_KEY = 'portfolio.locale';

@Injectable({ providedIn: 'root' })
export class TranslationService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly _locale = signal<Locale>(this.initialLocale());

  readonly locale = this._locale.asReadonly();
  readonly ui = computed(() => UI[this._locale()]);

  constructor() {
    this.apply(this._locale());
  }

  setLocale(locale: Locale): void {
    if (locale === this._locale()) return;
    this._locale.set(locale);
    this.apply(locale);
  }

  toggle(): void {
    this.setLocale(this._locale() === 'fr' ? 'en' : 'fr');
  }

  l(value: Localized): string {
    return value[this._locale()];
  }

  private initialLocale(): Locale {
    if (typeof location !== 'undefined') {
      const requested = new URLSearchParams(location.search).get('lang');
      if (requested === 'fr' || requested === 'en') return requested;
    }
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'fr' || stored === 'en') return stored;
    } catch {
      // Storage can be unavailable in private mode.
    }
    return 'fr';
  }

  private apply(locale: Locale): void {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
    }
    try {
      localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage failures.
    }

    const meta = UI[locale].meta;
    this.title.setTitle(meta.title);
    this.meta.updateTag({ name: 'description', content: meta.description });
    this.meta.updateTag({ property: 'og:title', content: meta.title });
    this.meta.updateTag({ property: 'og:description', content: meta.description });
    this.meta.updateTag({ property: 'og:locale', content: locale === 'fr' ? 'fr_FR' : 'en_US' });
  }
}
