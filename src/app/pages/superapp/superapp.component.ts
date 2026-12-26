import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular/standalone';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-superapp',
  standalone: true,
  imports: [CommonModule, RouterLink, IonContent, HeaderComponent, FooterComponent],
  template: `
    <app-header></app-header>
    <div class="page-content">
      <section class="hero">
        <div class="pm-container">
          <span class="eyebrow">COMPLETE BUSINESS IN A BOX</span>
          <h1>Launch your own ride-hailing &amp; delivery business</h1>
          <p class="lede">
            Five production-ready apps - Rider, Driver, Vendor, Admin and Dispatch - already built, tested and working together. Put your brand on them, build your APKs, and start taking bookings.
          </p>
          <div class="cta-row">
            <a routerLink="/configure" class="pm-btn pm-btn-primary cta-lg">Customize your apps</a>
            <a routerLink="/analytics" class="pm-btn pm-btn-outline cta-lg">See market analytics</a>
            <a routerLink="/pricing" class="pm-btn pm-btn-outline cta-lg">View pricing</a>
          </div>
          <p class="cta-note">No code to write. Preview every app with your name, logo and colours before you build.</p>
        </div>
      </section>

      <section class="pm-section">
        <div class="pm-container">
          <h2 class="pm-heading-lg center">How it works</h2>
          <div class="steps">
            <div class="step">
              <span class="step-no">1</span>
              <h3>Tell us your brand</h3>
              <p>Enter your business name, logo, colours, currency and support contacts for all five apps.</p>
            </div>
            <div class="step">
              <span class="step-no">2</span>
              <h3>Preview instantly</h3>
              <p>See exactly how each app will look on a phone - live, before you commit to anything.</p>
            </div>
            <div class="step">
              <span class="step-no">3</span>
              <h3>Build your APKs</h3>
              <p>Request a build with your branding baked in, then download the Android apps to test on real phones.</p>
            </div>
            <div class="step">
              <span class="step-no">4</span>
              <h3>Launch &amp; grow</h3>
              <p>Connect your own Firebase project, set your fares in Admin, and start onboarding riders and drivers.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="pm-section alt">
        <div class="pm-container">
          <h2 class="pm-heading-lg center">The five apps you get</h2>
          <p class="section-note">Click any card to open the live demo.</p>
          <div class="apps-grid">
            <a class="app-card app-card-link" *ngFor="let app of apps" [href]="app.url" target="_blank" rel="noopener">
              <div class="app-icon">{{ app.icon }}</div>
              <h3>{{ app.name }}</h3>
              <p>{{ app.blurb }}</p>
              <ul>
                <li *ngFor="let f of app.features">{{ f }}</li>
              </ul>
              <span class="try-link">Try live demo &rarr;</span>
            </a>
          </div>
          <div class="center-row">
            <a routerLink="/configure" class="pm-btn pm-btn-primary cta-lg">Start customizing - it takes 2 minutes</a>
          </div>
        </div>
      </section>

      <section class="pm-section">
        <div class="pm-container">
          <h2 class="pm-heading-lg center">Built-in features</h2>
          <div class="features">
            <div class="feature" *ngFor="let f of features">
              <strong>{{ f.title }}</strong>
              <span>{{ f.text }}</span>
            </div>
          </div>
        </div>
      </section>

      <section class="pm-section alt">
        <div class="pm-container">
          <div class="split">
            <div>
              <h2 class="pm-heading-lg">Know your market before you spend</h2>
              <p class="split-text">See market size, growth, typical fares and how people actually pay in your country - then price your Super App to win.</p>
              <a routerLink="/analytics" class="pm-btn pm-btn-outline">Open market analytics</a>
            </div>
            <div>
              <h2 class="pm-heading-lg">Ready when you are</h2>
              <p class="split-text">Add your name, logo and colours, preview all five apps live, and request your branded build.</p>
              <a routerLink="/configure" class="pm-btn pm-btn-primary">Customize &amp; build yours</a>
            </div>
          </div>
        </div>
      </section>
    <app-footer></app-footer>
    </div>
    
  `,
  styles: [`
    .hero { padding: 72px 0 56px; text-align: center; background: linear-gradient(180deg, #ffffff 0%, #EEF2FF 100%); overflow: hidden; }
    .eyebrow { display: inline-block; font-size: 12px; font-weight: 800; letter-spacing: 2px; color: #6366F1; background: rgba(99,102,241,.1); padding: 6px 14px; border-radius: 999px; margin-bottom: 18px; }
    .hero h1 { font-size: clamp(2rem, 5vw, 3.4rem); font-weight: 800; letter-spacing: -0.02em; line-height: 1.08; max-width: 820px; margin: 0 auto 16px; color: var(--pm-text-primary); }
    .lede { font-size: 1.08rem; color: var(--pm-text-secondary); max-width: 680px; margin: 0 auto 28px; line-height: 1.6; }
    .cta-row { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
    .cta-lg { padding: 14px 26px; font-size: 1rem; border-radius: 999px; }
    .cta-note { margin-top: 14px; font-size: .9rem; color: var(--pm-text-secondary); }
    .center { text-align: center; }
    .alt { background: var(--pm-surface-muted, #F8FAFC); }
    .steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 18px; margin-top: 32px; }
    .step { background: var(--pm-surface); border: 1px solid var(--pm-border-light); border-radius: 20px; padding: 26px 22px; }
    .step-no { display: inline-grid; place-items: center; width: 38px; height: 38px; border-radius: 12px; background: linear-gradient(135deg,#6366F1,#A855F7); color: #fff; font-weight: 800; margin-bottom: 14px; }
    .step h3 { margin: 0 0 8px; font-size: 1.05rem; }
    .step p { margin: 0; color: var(--pm-text-secondary); line-height: 1.55; font-size: .95rem; }
    .apps-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 18px; margin-top: 32px; }
    .app-card { background: var(--pm-surface); border: 1px solid var(--pm-border-light); border-radius: 20px; padding: 24px 22px; transition: transform .2s ease, box-shadow .2s ease; }
    .app-card-link { text-decoration: none; color: inherit; display: block; cursor: pointer; }
    .app-card-link:hover { transform: translateY(-4px); box-shadow: var(--pm-shadow-card-hover); }
    .app-icon { font-size: 30px; margin-bottom: 10px; }
    .app-card h3 { margin: 0 0 8px; }
    .app-card p { color: var(--pm-text-secondary); font-size: .93rem; line-height: 1.5; margin: 0 0 12px; }
    .app-card ul { margin: 0; padding-left: 18px; color: var(--pm-text-secondary); font-size: .9rem; line-height: 1.7; }
    .try-link { display: inline-block; margin-top: 14px; font-weight: 700; color: #6366F1; font-size: .92rem; }
    .section-note { text-align: center; color: var(--pm-text-secondary); margin: -6px 0 0; font-size: .95rem; }
    .center-row { text-align: center; margin-top: 36px; }
    .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; margin-top: 30px; }
    .split { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 28px; }
    .split-text { color: var(--pm-text-secondary); line-height: 1.6; max-width: 480px; margin: 0 0 18px; }
    .feature { display: flex; flex-direction: column; gap: 4px; padding: 18px 20px; border: 1px solid var(--pm-border-light); border-radius: 16px; background: var(--pm-surface); }
    .feature span { color: var(--pm-text-secondary); font-size: .92rem; line-height: 1.5; }
  `]
})
export class SuperappComponent {
  apps = [
    { icon: '🚖', name: 'Rider App', url: 'https://rider-mono.vercel.app', blurb: 'What your customers use to book rides, send parcels and order from stores.', features: ['Book rides with live driver tracking', 'Parcel delivery & store ordering', 'Wallet, cards and cash payments', 'Trip history, ratings and support'] },
    { icon: '🚗', name: 'Driver App', url: 'https://driver-mono.vercel.app', blurb: 'Your drivers accept trips, navigate to pickups and track earnings.', features: ['Real-time trip requests', 'In-app navigation & trip flow', 'Earnings, wallet and payout view', 'Online/offline status'] },
    { icon: '🏪', name: 'Vendor App', url: 'https://vendormono.vercel.app', blurb: 'Stores and restaurants manage menus, inventory and incoming orders.', features: ['Menu & product management', 'Order management dashboard', 'Inventory tracking', 'Order history'] },
    { icon: '🛠️', name: 'Admin App', url: 'https://admin-mono-two.vercel.app', blurb: 'You control the whole business: prices, users, drivers and reports.', features: ['Fare & pricing configuration', 'User, driver and vendor management', 'Ride & order oversight', 'Platform settings'] },
    { icon: '🎧', name: 'Dispatch App', url: 'https://pegasus-superapp-monorepo-9tuw.vercel.app', blurb: 'Your operations team assigns rides manually and watches the fleet live.', features: ['Manual ride dispatch', 'Live driver tracking', 'Auto-assign options', 'Delivery dispatch'] },
  ];

  features = [
    { title: 'Real-time tracking', text: 'Riders see their driver move on the map; dispatchers see the whole fleet.' },
    { title: 'You set the prices', text: 'Base fares, per-km rates and vehicle types are configured in Admin - no code edits.' },
    { title: 'Payments built in', text: 'Wallet top-ups, saved cards and cash, with a payment server included.' },
    { title: 'Chat & notifications', text: 'Rider-driver chat and push notifications keep trips running smoothly.' },
    { title: 'Multi-currency & languages', text: 'Currency, country and language settings per deployment.' },
    { title: 'Your Firebase, your data', text: 'Connect your own project - your users and revenue stay yours.' },
  ];
}
