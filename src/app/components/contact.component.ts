
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PROFILE } from '../data/portfolio-data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
  <section id="contact">
    <div class="container">

      <div class="sec-head">
        <div class="badge">
          <span class="dot"></span> Contact
        </div>

        <h2>Let's build <span>something great</span></h2>

        <p class="sub">
          Open for freelance, full-time & collaboration.
          I reply within 24h.
        </p>
      </div>

      <div class="grid2">

        <!-- CONTACT FORM -->
        <form
          class="card contact"
          (ngSubmit)="send()"
          #f="ngForm"
        >

          <input
            name="name"
            [(ngModel)]="model.name"
            required
            placeholder="Your name *"
          />

          <input
            name="email"
            [(ngModel)]="model.email"
            required
            type="email"
            email
            placeholder="Your email *"
          />

          <input
            name="subject"
            [(ngModel)]="model.subject"
            placeholder="Project type (e.g. E-commerce)"
          />

          <textarea
            name="message"
            [(ngModel)]="model.message"
            required
            rows="5"
            placeholder="Tell me about your project..."
          ></textarea>

          <!-- SEND BUTTON -->
          <button
            class="btn btn-primary"
            type="submit"
            [disabled]="isSending || f.invalid"
          >
            <ng-container *ngIf="!isSending">
              Send Message ✉️
            </ng-container>

            <ng-container *ngIf="isSending">
              Sending... ⏳
            </ng-container>
          </button>

          <!-- SUCCESS MESSAGE -->
          <p
            *ngIf="sent"
            style="color:#00e5a0;font-weight:600;margin-top:15px"
            role="status"
          >
            ✅ Thank you {{ sentName }}!
            Your message has been sent successfully.
          </p>

          <!-- ERROR MESSAGE -->
          <p
            *ngIf="errorMessage"
            style="color:#ff6464;font-weight:600;margin-top:15px"
            role="alert"
          >
            ❌ {{ errorMessage }}
          </p>

        </form>

        <!-- CONTACT INFORMATION -->
        <div class="card">

          <h3>📬 Contact info</h3>

          <p style="color:#9aa3c7;margin:10px 0">
            ✉️
            <a
              [href]="'mailto:'+p.email"
              style="color:#00e5a0;font-weight:600"
            >
              {{ p.email }}
            </a>

            <br>
            📍 {{ p.location }}

            <br>
            🕐 Available: Mon–Sat
          </p>

          <div class="chips">

            <a
              class="chip"
              [href]="p.github"
              target="_blank"
              rel="noopener noreferrer"
              style="text-decoration:none"
            >
              💻 GitHub: wassel-aguech
            </a>

            <a
              class="chip blue"
              [href]="p.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              style="text-decoration:none"
            >
              💼 LinkedIn
            </a>

            <a
              class="chip purple"
              [href]="'mailto:'+p.email"
              style="text-decoration:none"
            >
              ✉️ Email me
            </a>

          </div>

          <hr style="border:0;border-top:1px solid rgba(255,255,255,.1);margin:18px 0">

          <h4>⚡ Quick services</h4>

          <p style="color:#9aa3c7">
            Landing pages • Business apps • REST APIs •
            Docker deploy • Bug fixes • AI integration
          </p>

        </div>

      </div>
    </div>
  </section>
  `
})
export class ContactComponent {

  p = PROFILE;

  // Web3Forms configuration
  private readonly ACCESS_KEY =
    'f2337639-4543-484b-bac0-4731338a7594';

  // Form data
  model = {
    name: '',
    email: '',
    subject: '',
    message: ''
  };

  // Form states
  isSending = false;
  sent = false;
  sentName = '';
  errorMessage = '';

  // Send email
  async send(): Promise<void> {

    if (
      this.isSending ||
      !this.model.name.trim() ||
      !this.model.email.trim() ||
      !this.model.message.trim()
    ) {
      return;
    }

    this.isSending = true;
    this.sent = false;
    this.errorMessage = '';

    const clientName = this.model.name.trim();

    const payload = {
      access_key: this.ACCESS_KEY,
      name: clientName,
      email: this.model.email.trim(),
      subject: this.model.subject.trim() ||
        `Portfolio contact from ${clientName}`,
      message: this.model.message.trim(),
      from_name: 'Wassel.dev Portfolio'
    };

    try {

      const response = await fetch(
        'https://api.web3forms.com/submit',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(payload)
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || 'Failed to send your message.'
        );
      }

      // Success
      this.sentName = clientName;
      this.sent = true;

      // Reset form
      this.model = {
        name: '',
        email: '',
        subject: '',
        message: ''
      };

    } catch (error) {

      console.error('Web3Forms error:', error);

      this.errorMessage =
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again.';

    } finally {

      this.isSending = false;

    }
  }
}
