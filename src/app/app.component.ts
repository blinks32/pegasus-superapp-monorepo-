import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SeoService } from './services/seo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <!-- Plain Angular outlet: this is a website, so pages swap instantly
         with normal window scrolling instead of Ionic's stacked page
         transitions (which could freeze the previous page on screen). -->
    <router-outlet></router-outlet>
  `,
  styles: [],
})
export class AppComponent implements OnInit {
  private seo = inject(SeoService);

  ngOnInit() {
    this.seo.init();
    this.seo.setWebsiteSchema();
    this.seo.setOrganizationSchema();
  }
}
