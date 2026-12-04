import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar.component';
import { FooterComponent } from './components/footer.component';
import { ScrollTopComponent } from './components/scroll-top.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, FooterComponent, ScrollTopComponent, RouterOutlet],
  template: `
    <app-navbar />
    <router-outlet />
    <app-footer />
    <app-scroll-top />
  `
})
export class AppComponent {}
