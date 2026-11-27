import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TESTIMONIALS, POSTS } from '../data/portfolio-data';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  template: `
  <section id="testimonials"><div class="container">
    <div class="sec-head"><div class="badge"><span class="dot"></span> Testimonials</div>
    <h2>What clients <span>say</span></h2></div>
    <div class="testis">
      <div class="card" *ngFor="let t of testis">
        <div style="font-size:2rem">{{ t.emoji }}</div>
        <p style="margin:12px 0">“{{ t.text }}”</p>
        <b>{{ t.name }}</b><br><span style="color:#9aa3c7;font-size:.85rem">{{ t.role }}</span>
      </div>
    </div>
  </div></section>
  `
})
export class TestimonialsComponent { testis = TESTIMONIALS; }
