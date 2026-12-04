import { Component, inject } from '@angular/core';
import { CERTIFICATIONS, EDUCATION, LANGUAGES } from '../data/portfolio-data';
import { TranslationService } from '../i18n/translation.service';

@Component({
  selector: 'app-education',
  standalone: true,
  template: `
    <section id="education">
      <div class="container">
        <div class="sec-head">
          <div class="badge"><span class="dot"></span> {{ ui().education.eyebrow }}</div>
          <h2>{{ ui().education.title }} <span>{{ ui().education.titleAccent }}</span></h2>
          <p class="sub">{{ ui().education.subtitle }}</p>
          <button class="sec-toggle" (click)="open=!open" [attr.aria-expanded]="open" [attr.aria-label]="ui().common.collapse"><span class="chev">▾</span></button>
        </div>

        <div class="collapsible" [class.closed]="!open"><div class="collapsible-in">
        <div class="edu-grid">
          <div class="card">
            <h3>{{ ui().education.educationTitle }}</h3>
            @for (item of education; track item.school.fr) {
              <div class="edu-item">
                <div class="edu-head">
                  <b>{{ i18n.l(item.degree) }}</b>
                  @if (item.current) {
                    <span class="chip">{{ ui().education.current }}</span>
                  }
                </div>
                <p>{{ i18n.l(item.school) }}, {{ i18n.l(item.location) }}</p>
                <span class="mono">{{ i18n.l(item.period) }}</span>
              </div>
            }
          </div>

          <div class="card">
            <h3>{{ ui().education.certificationsTitle }}</h3>
            @for (cert of certifications; track cert.title.fr) {
              <div class="cert-item">
                <b>{{ i18n.l(cert.org) }}</b>
                <p>{{ i18n.l(cert.title) }}</p>
                <span class="mono">{{ cert.year }}</span>
              </div>
            }
          </div>
        </div>

        <div class="card languages-card">
          <h3>{{ ui().education.languagesTitle }}</h3>
          <div class="lang-list">
            @for (lang of languages; track lang.name.fr) {
              <div>
                <b>{{ i18n.l(lang.name) }}</b>
                <span>{{ i18n.l(lang.level) }}</span>
              </div>
            }
          </div>
        </div>
        </div></div>
      </div>
    </section>
  `
})
export class EducationComponent {
  open = true;
  readonly education = EDUCATION;
  readonly certifications = CERTIFICATIONS;
  readonly languages = LANGUAGES;
  readonly i18n = inject(TranslationService);
  readonly ui = this.i18n.ui;
}
