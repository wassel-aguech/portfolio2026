import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PROFILE } from '../data/portfolio-data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
  <section id="contact"><div class="container">
    <div class="sec-head"><div class="badge"><span class="dot"></span> Contact</div>
    <h2>Let's build <span>something great</span></h2>
    <p class="sub">Open for freelance, full-time & collaboration. I reply within 24h.</p></div>
    <div class="grid2">
      <form class="card contact" (ngSubmit)="send()" #f="ngForm">
        <input name="name" [(ngModel)]="model.name" required placeholder="Your name *" />
        <input name="email" [(ngModel)]="model.email" required type="email" placeholder="Your email *" />
        <input name="subject" [(ngModel)]="model.subject" placeholder="Project type (e.g. E-commerce)" />
        <textarea name="message" [(ngModel)]="model.message" required rows="5" placeholder="Tell me about your project..."></textarea>
        <button class="btn btn-primary" type="submit">Send Message ✉️</button>
        <p *ngIf="sent" style="color:#00e5a0;font-weight:600">✅ Thanks {{ model.name }}! Message ready — email me at {{ p.email }}</p>
      </form>
      <div class="card">
        <h3>📬 Contact info</h3>
        <p style="color:#9aa3c7;margin:10px 0">✉️ <a [href]="'mailto:'+p.email" style="color:#00e5a0;font-weight:600">{{ p.email }}</a><br>📍 {{ p.location }}<br>🕐 Available: Mon–Sat</p>
        <div class="chips">
          <a class="chip" [href]="p.github" target="_blank" style="text-decoration:none">💻 GitHub: wassel-aguech</a>
          <a class="chip blue" [href]="p.linkedin" target="_blank" style="text-decoration:none">💼 LinkedIn</a>
          <a class="chip purple" [href]="'mailto:'+p.email" style="text-decoration:none">✉️ Email me</a>
        </div>
        <hr style="border:0;border-top:1px solid rgba(255,255,255,.1);margin:18px 0">
        <h4>⚡ Quick services</h4>
        <p style="color:#9aa3c7">Landing pages • Business apps • REST APIs • Docker deploy • Bug fixes • AI integration</p>
      </div>
    </div>
  </div></section>
  `
})
export class ContactComponent {
  p = PROFILE;
  model = { name: '', email: '', subject: '', message: '' };
  sent = false;
  send() {
    if (!this.model.name || !this.model.email || !this.model.message) return;
    this.sent = true;
    const subject = encodeURIComponent(this.model.subject || `Portfolio contact from ${this.model.name}`);
    const body = encodeURIComponent(`${this.model.message}\n\n— ${this.model.name} (${this.model.email})`);
    window.location.href = `mailto:${this.p.email}?subject=${subject}&body=${body}`;
  }
}
