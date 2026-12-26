import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular/standalone';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';

interface Plan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  checkoutUrl: string;
  featured?: boolean;
  note?: string;
}

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule, RouterLink, IonContent, HeaderComponent, FooterComponent],
  template: `
    <app-header></app-header>
    <div class="page-content">
      <section class="page-head">
        <div class="pm-container">
          <span class="eyebrow">PRICING</span>
          <h1>Launch your Super App business</h1>
          <p>Pick a plan, customise the five apps with your brand, and go live. Every plan includes the full Rider, Driver, Vendor, Admin and Dispatch apps.</p>
        </div>
      </section>

      <section class="pm-section">
        <div class="pm-container">
          <div class="plans">
            <div class="plan" *ngFor="let plan of plans" [class.featured]="plan.featured">
              <div class="plan-top">
                <span class="plan-badge" *ngIf="plan.featured">Most popular</span>
                <h2>{{ plan.name }}</h2>
                <p class="plan-desc">{{ plan.description }}</p>
                <div class="price-row">
                  <span class="price">{{ plan.price }}</span>
                  <span class="period">{{ plan.period }}</span>
                </div>
              </div>
              <ul class="features">
                <li *ngFor="let f of plan.features"><span class="check">&#10003;</span><span>{{ f }}</span></li>
              </ul>
              <a [href]="checkoutLink(plan)" class="pm-btn cta" [class.pm-btn-primary]="plan.featured" [class.pm-btn-outline]="!plan.featured">{{ plan.cta }}</a>
              <p class="plan-note" *ngIf="plan.note">{{ plan.note }}</p>
            </div>
          </div>

          <div class="trust">
            <div class="trust-item"><strong>5 apps included</strong><span>Rider, Driver, Vendor, Admin, Dispatch</span></div>
            <div class="trust-item"><strong>Your brand</strong><span>Name, logo, colours, currency, country</span></div>
            <div class="trust-item"><strong>Real demos</strong><span>Test the live apps before you buy</span></div>
            <div class="trust-item"><strong>Support</strong><span>Setup help and handover included</span></div>
          </div>

          <div class="faq">
            <h2 class="pm-heading-lg center">Common questions</h2>
            <div class="faq-grid">
              <div class="faq-item" *ngFor="let q of faqs">
                <h3>{{ q.q }}</h3>
                <p>{{ q.a }}</p>
              </div>
            </div>
          </div>

          <div class="contact-cta">
            <h2>Need a custom plan?</h2>
            <p>For multi-city rollout, custom features, or source-code licensing, talk to us.</p>
            <div class="cta-row">
              <a href="mailto:chndth@gmail.com?subject=Super%20App%20custom%20plan" class="pm-btn pm-btn-primary">Contact us</a>
              <a routerLink="/configure" class="pm-btn pm-btn-outline">Try the configurator</a>
            </div>
          </div>
        </div>
      </section>
    </div>
    <app-footer></app-footer>
  `,
  styles: [`
    .page-head { padding: 56px 0 8px; text-align: center; }
    .eyebrow { display: inline-block; font-size: 12px; font-weight: 800; letter-spacing: 2px; color: #6366F1; background: rgba(99,102,241,.1); padding: 6px 14px; border-radius: 999px; margin-bottom: 16px; }
    .page-head h1 { font-size: clamp(1.9rem, 4vw, 2.8rem); font-weight: 800; letter-spacing: -0.02em; margin: 0 0 12px; }
    .page-head p { color: var(--pm-text-secondary); max-width: 680px; margin: 0 auto; line-height: 1.6; }
    .plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 22px; margin: 24px 0 28px; align-items: stretch; }
    .plan { background: var(--pm-surface); border: 1px solid var(--pm-border-light); border-radius: 24px; padding: 28px 24px; display: flex; flex-direction: column; gap: 18px; }
    .plan.featured { border-color: #6366F1; box-shadow: 0 16px 40px rgba(99,102,241,.16); position: relative; }
    .plan-badge { display: inline-block; align-self: flex-start; font-size: 11px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; color: #fff; background: linear-gradient(135deg,#6366F1,#A855F7); padding: 6px 10px; border-radius: 999px; margin-bottom: 6px; }
    .plan h2 { margin: 0; font-size: 1.4rem; }
    .plan-desc { margin: 6px 0 0; color: var(--pm-text-secondary); line-height: 1.55; font-size: .94rem; min-height: 44px; }
    .price-row { display: flex; align-items: baseline; gap: 8px; margin-top: 14px; }
    .price { font-size: 2rem; font-weight: 800; letter-spacing: -0.02em; }
    .period { color: var(--pm-text-secondary); font-size: .92rem; }
    .features { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 10px; flex: 1; }
    .features li { display: flex; gap: 10px; align-items: flex-start; font-size: .93rem; line-height: 1.5; color: var(--pm-text-secondary); }
    .check { color: #16A34A; font-weight: 800; flex-shrink: 0; }
    .cta { text-align: center; border-radius: 999px; padding: 14px 20px; }
    .plan-note { margin: 0; text-align: center; font-size: .82rem; color: var(--pm-text-secondary); }
    .trust { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 14px; margin: 10px 0 28px; }
    .trust-item { background: var(--pm-surface-muted, #F8FAFC); border: 1px solid var(--pm-border-light); border-radius: 16px; padding: 18px; display: flex; flex-direction: column; gap: 4px; }
    .trust-item span { color: var(--pm-text-secondary); font-size: .9rem; }
    .faq { margin: 10px 0 20px; }
    .center { text-align: center; }
    .faq-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 18px; margin-top: 22px; }
    .faq-item { background: var(--pm-surface); border: 1px solid var(--pm-border-light); border-radius: 18px; padding: 22px; }
    .faq-item h3 { margin: 0 0 8px; font-size: 1rem; }
    .faq-item p { margin: 0; color: var(--pm-text-secondary); line-height: 1.6; font-size: .93rem; }
    .contact-cta { text-align: center; padding: 36px 24px; border: 1px solid var(--pm-border-light); border-radius: 24px; background: linear-gradient(180deg,#ffffff 0%, #F8FAFC 100%); }
    .contact-cta h2 { margin: 0 0 8px; }
    .contact-cta p { margin: 0 0 18px; color: var(--pm-text-secondary); }
    .cta-row { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
  `]
})
export class PricingComponent {
  // Replace these with your real Lemon Squeezy / Paystack checkout links.
  // Leave empty to fall back to the contact email.
  checkoutLinks: Record<string, string> = {
    starter: '',
    business: '',
    enterprise: ''
  };
  contactEmail = 'chndth@gmail.com';

  plans: Plan[] = [
    {
      name: 'Starter',
      price: '$499',
      period: 'one-time setup',
      description: 'For launching in one city with your brand on all five apps.',
      features: [
        'All 5 apps: Rider, Driver, Vendor, Admin, Dispatch',
        'Your name, logo, colours and currency',
        'Android APK builds for testing',
        'Firebase/project setup guidance',
        'Admin configuration walkthrough (fares, services)',
        '14 days launch support'
      ],
      cta: 'Get Starter',
      checkoutUrl: '',
      note: 'Best for a pilot in one city.'
    },
    {
      name: 'Business',
      price: '$1,499',
      period: 'one-time setup',
      description: 'For a serious launch with hands-on setup and ongoing help.',
      featured: true,
      features: [
        'Everything in Starter',
        'We deploy and configure the full platform for you',
        'Your own Firebase project connected',
        'Store-ready Android builds (AAB/APK)',
        'Payment, maps and notifications configured',
        '30 days priority support + bug fixes',
        '1 round of branding/custom text changes'
      ],
      cta: 'Get Business',
      checkoutUrl: '',
      note: 'Recommended for most operators.'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'quote',
      description: 'For multi-city rollout, custom features, or source-code licensing.',
      features: [
        'Everything in Business',
        'Custom features and integrations',
        'Multi-city / multi-region setup',
        'Source-code license options',
        'SLA and extended support',
        'Team training and handover'
      ],
      cta: 'Talk to us',
      checkoutUrl: '',
      note: 'We scope and quote within 48 hours.'
    }
  ];

  faqs = [
    { q: 'Do I get all five apps?', a: 'Yes. Rider, Driver, Vendor, Admin and Dispatch are included, branded for your business.' },
    { q: 'Do I need to code?', a: 'No. You provide your brand and settings in the configurator; we handle the build and setup. You manage day-to-day operations from the Admin app.' },
    { q: 'Can I test before going live?', a: 'Yes. You can try the live demos now, and we deliver test APKs so you can run real trips before launch.' },
    { q: 'Who owns the data?', a: 'You do. The platform connects to your own Firebase/project accounts, so your riders, drivers and revenue data stay under your control.' },
    { q: 'What about the app stores?', a: 'We provide store-ready builds. App Store / Play Store developer accounts and review approvals are handled under your accounts (we guide you).' },
    { q: 'How do payments to drivers/riders work?', a: 'The platform supports wallet, card and cash flows. Payment gateway setup (Paystack/Stripe etc.) is configured for your country during setup.' }
  ];

  checkoutLink(plan: Plan): string {
    const key = plan.name.toLowerCase();
    const direct = this.checkoutLinks[key];
    if (direct) return direct;
    const subject = encodeURIComponent(`Super App ${plan.name} plan`);
    const body = encodeURIComponent(
      `Hello,\n\nI want to get started with the Super App ${plan.name} plan (${plan.price}).\n\nBusiness name: ${this.planContext()}\n\nPlease send me the next steps.`
    );
    return `mailto:${this.contactEmail}?subject=${subject}&body=${body}`;
  }

  private planContext(): string {
    return '(add your business name)';
  }
}
