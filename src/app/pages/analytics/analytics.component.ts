import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular/standalone';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';

interface RegionData {
  marketUsdBn: number;
  growthPct: number;
  avgFare: string;
  smartphonePct: number;
  digitalPayPct: number;
  cashPct: number;
  tip: string;
}

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule, RouterLink, IonContent, HeaderComponent, FooterComponent],
  template: `
    <app-header></app-header>
    <ion-content>
      <section class="page-head">
        <div class="pm-container">
          <span class="eyebrow">MARKET ANALYTICS</span>
          <h1>Understand your market before you launch</h1>
          <p>Pick your country to see the numbers that matter for a ride-hailing and delivery business — market size, growth, fares, phone penetration and how people pay.</p>
        </div>
      </section>

      <section class="pm-section">
        <div class="pm-container">
          <div class="region-row">
            <button *ngFor="let r of regions" (click)="selected = r.key" [class.active]="selected === r.key" class="region-btn">{{ r.label }}</button>
          </div>

          <ng-container *ngIf="current as c">
            <div class="cards">
              <div class="card">
                <span class="card-label">Ride-hailing market size</span>
                <strong class="card-value">$ {{ c.marketUsdBn }}bn</strong>
                <span class="card-sub">annual revenue, indicative</span>
              </div>
              <div class="card">
                <span class="card-label">Annual growth</span>
                <strong class="card-value">{{ c.growthPct }}%</strong>
                <span class="card-sub">year on year</span>
              </div>
              <div class="card">
                <span class="card-label">Typical city fare</span>
                <strong class="card-value">{{ c.avgFare }}</strong>
                <span class="card-sub">per short trip</span>
              </div>
              <div class="card">
                <span class="card-label">Smartphone penetration</span>
                <strong class="card-value">{{ c.smartphonePct }}%</strong>
                <span class="card-sub">of adults</span>
              </div>
            </div>

            <div class="bars panel">
              <h3>How people pay</h3>
              <div class="bar-row">
                <span>Digital payments (wallet / card)</span>
                <div class="bar"><div class="fill digital" [style.width.%]="c.digitalPayPct"></div></div>
                <strong>{{ c.digitalPayPct }}%</strong>
              </div>
              <div class="bar-row">
                <span>Cash</span>
                <div class="bar"><div class="fill cash" [style.width.%]="c.cashPct"></div></div>
                <strong>{{ c.cashPct }}%</strong>
              </div>
              <p class="tip">💡 {{ c.tip }}</p>
            </div>
          </ng-container>

          <div class="panel practices">
            <h3>Best practices that work in every market</h3>
            <div class="practice-grid">
              <div *ngFor="let p of practices">
                <strong>{{ p.title }}</strong>
                <span>{{ p.text }}</span>
              </div>
            </div>
          </div>

          <p class="disclaimer">
            Figures are indicative planning estimates compiled for product research to help you size opportunity and set fares.
            Validate with licensed local data (e.g. national statistics, GSMA, Statista) before investing.
          </p>

          <div class="center-row">
            <a routerLink="/configure" class="pm-btn pm-btn-primary cta-lg">Customize your app for this market</a>
          </div>
        </div>
      </section>
    </ion-content>
    <app-footer></app-footer>
  `,
  styles: [`
    .page-head { padding: 56px 0 8px; text-align: center; }
    .eyebrow { display: inline-block; font-size: 12px; font-weight: 800; letter-spacing: 2px; color: #6366F1; background: rgba(99,102,241,.1); padding: 6px 14px; border-radius: 999px; margin-bottom: 16px; }
    .page-head h1 { font-size: clamp(1.9rem, 4vw, 2.8rem); font-weight: 800; letter-spacing: -0.02em; margin: 0 0 12px; }
    .page-head p { color: var(--pm-text-secondary); max-width: 640px; margin: 0 auto; line-height: 1.6; }
    .region-row { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin: 24px 0 28px; }
    .region-btn { padding: 10px 20px; border-radius: 999px; border: 1.5px solid var(--pm-border); background: var(--pm-surface); font: inherit; font-weight: 700; font-size: .92rem; cursor: pointer; transition: all .2s ease; }
    .region-btn:hover { border-color: #6366F1; }
    .region-btn.active { background: linear-gradient(135deg,#6366F1,#A855F7); color: #fff; border-color: transparent; }
    .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 20px; }
    .card { background: var(--pm-surface); border: 1px solid var(--pm-border-light); border-radius: 20px; padding: 22px; display: flex; flex-direction: column; gap: 6px; }
    .card-label { font-size: .78rem; font-weight: 700; letter-spacing: .6px; text-transform: uppercase; color: var(--pm-text-secondary); }
    .card-value { font-size: 1.9rem; font-weight: 800; letter-spacing: -0.02em; }
    .card-sub { color: var(--pm-text-secondary); font-size: .85rem; }
    .panel { background: var(--pm-surface); border: 1px solid var(--pm-border-light); border-radius: 20px; padding: 24px; margin-bottom: 20px; }
    .panel h3 { margin: 0 0 16px; }
    .bar-row { display: grid; grid-template-columns: 220px 1fr 52px; gap: 14px; align-items: center; margin-bottom: 12px; font-size: .92rem; }
    @media (max-width: 620px) { .bar-row { grid-template-columns: 1fr; gap: 6px; } }
    .bar { height: 14px; border-radius: 999px; background: #E2E8F0; overflow: hidden; }
    .fill { height: 100%; border-radius: 999px; transition: width .6s ease; }
    .fill.digital { background: linear-gradient(90deg,#6366F1,#A855F7); }
    .fill.cash { background: linear-gradient(90deg,#F59E0B,#F97316); }
    .tip { margin: 14px 0 0; color: var(--pm-text-secondary); line-height: 1.6; }
    .practice-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
    .practice-grid > div { display: flex; flex-direction: column; gap: 4px; }
    .practice-grid span { color: var(--pm-text-secondary); font-size: .92rem; line-height: 1.55; }
    .disclaimer { font-size: .82rem; color: var(--pm-text-secondary); max-width: 760px; margin: 0 auto 8px; text-align: center; line-height: 1.6; }
    .center-row { text-align: center; margin: 28px 0 8px; }
    .cta-lg { padding: 14px 26px; font-size: 1rem; border-radius: 999px; }
  `]
})
export class AnalyticsComponent {
  selected = 'NG';

  regions = [
    { key: 'NG', label: '🇳🇬 Nigeria' },
    { key: 'KE', label: '🇰🇪 Kenya' },
    { key: 'GH', label: '🇬🇭 Ghana' },
    { key: 'ZA', label: '🇿🇦 South Africa' },
    { key: 'EG', label: '🇪🇬 Egypt' },
    { key: 'MA', label: '🇲🇦 Morocco' },
    { key: 'AE', label: '🇦🇪 UAE' },
    { key: 'GB', label: '🇬🇧 United Kingdom' },
  ];

  // Indicative planning estimates — see disclaimer on the page.
  data: Record<string, RegionData> = {
    NG: { marketUsdBn: 1.9, growthPct: 14, avgFare: '₦2,500', smartphonePct: 62, digitalPayPct: 45, cashPct: 55, tip: 'Nigeria is still cash-heavy outside Lagos/Abuja. Keep cash payments, add wallet top-ups by bank transfer, and price in Naira with a low minimum fare to win first-time riders.' },
    KE: { marketUsdBn: 0.6, growthPct: 12, avgFare: 'KSh 350', smartphonePct: 66, digitalPayPct: 78, cashPct: 22, tip: 'M-Pesa dominates payments in Kenya. Lead with mobile-money wallet top-ups and keep fares in KES.' },
    GH: { marketUsdBn: 0.35, growthPct: 11, avgFare: 'GH₵35', smartphonePct: 60, digitalPayPct: 55, cashPct: 45, tip: 'Mobile money (MTN MoMo) is the default in Ghana — support it from day one alongside cash.' },
    ZA: { marketUsdBn: 1.4, growthPct: 8, avgFare: 'R120', smartphonePct: 72, digitalPayPct: 70, cashPct: 30, tip: 'Safety features (live trip sharing, SOS) and card payments matter most in South African metros.' },
    EG: { marketUsdBn: 2.1, growthPct: 13, avgFare: 'EGP 60', smartphonePct: 70, digitalPayPct: 40, cashPct: 60, tip: 'Cairo is huge and traffic-heavy: clear pickup guidance and cash-at-trip-end win rider trust.' },
    MA: { marketUsdBn: 0.5, growthPct: 10, avgFare: 'MAD 35', smartphonePct: 68, digitalPayPct: 35, cashPct: 65, tip: 'French/Arabic language support and cash payments are essential in Morocco; plan localisation early.' },
    AE: { marketUsdBn: 1.1, growthPct: 9, avgFare: 'AED 25', smartphonePct: 95, digitalPayPct: 88, cashPct: 12, tip: 'The UAE is card-first with high expectations — polish, ETA accuracy and premium vehicle tiers sell.' },
    GB: { marketUsdBn: 7.8, growthPct: 6, avgFare: '£12', smartphonePct: 92, digitalPayPct: 92, cashPct: 8, tip: 'In the UK, licensing, driver checks and accessibility features are table stakes before you scale.' },
  };

  get current(): RegionData { return this.data[this.selected]; }

  practices = [
    { title: 'Start with one city', text: 'Concentrate drivers in a single city first. Liquidity — a car always nearby — is what makes riders come back.' },
    { title: 'Price transparently', text: 'Show the fare before booking, in local currency, with no surprises at drop-off.' },
    { title: 'Pay drivers predictably', text: 'Clear weekly payouts and visible earnings keep good drivers on your platform.' },
    { title: 'Safety sells', text: 'Live trip sharing, driver ratings and in-app chat increase trust and repeat bookings.' },
    { title: 'Local payments first', text: 'Support the payment method your market already uses — mobile money, bank transfer, cards or cash.' },
    { title: 'Measure weekly', text: 'Track completed trips, acceptance rate, average fare and rider repeat rate from your Admin app every week.' },
  ];
}
