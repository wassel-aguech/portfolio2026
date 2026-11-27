import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
  <footer><div class="container" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px">
    <span>© 2026 Wassel Aguech • Built with 🅰️ Angular & ☕ + 🤖</span>
    <span class="mono"><a href="#home" style="color:#00e5a0;text-decoration:none">↑ back to top</a></span>
  </div></footer>
  `
})
export class FooterComponent {}
