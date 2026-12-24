import { Component, inject, OnInit } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { SeoService } from './services/seo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IonApp, IonRouterOutlet],
  template: `
    <ion-app>
      <!-- Animated page transitions can deadlock on fast/web navigation,
           leaving the previous page visible until reload. This is a website,
           so swap pages instantly instead. -->
      <ion-router-outlet [animated]="false"></ion-router-outlet>
    </ion-app>
  `,
  styles: [],
})
export class AppComponent implements OnInit {
  private seo = inject(SeoService);
  private router = inject(Router);

  ngOnInit() {
    this.seo.init();
    this.seo.setWebsiteSchema();
    this.seo.setOrganizationSchema();
    this.scrollToTopOnNavigation();
  }

  /**
   * Every page scrolls inside its own <ion-content>, not the window, so
   * Angular's built-in scroll restoration cannot see the real scroller and
   * pages can appear stuck at the previous scroll offset after navigating.
   * Reset the active page's ion-content to the top after each navigation.
   */
  private scrollToTopOnNavigation() {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(() => {
        requestAnimationFrame(() => {
          setTimeout(() => {
            const outlet = document.querySelector('ion-router-outlet');
            const content = outlet?.querySelector('.ion-page:not(.ion-page-hidden) ion-content') as any;
            content?.scrollToTop?.(0);
          }, 50);
        });
      });
  }
}
