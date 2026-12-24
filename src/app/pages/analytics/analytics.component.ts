import { Component, OnInit, OnDestroy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular/standalone';
import { Firestore, collection, collectionData, query, orderBy, limit } from '@angular/fire/firestore';
import { Subscription } from 'rxjs';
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

interface Visit {
  country?: string;
  city?: string;
  timestamp?: any;
  productId?: string;
}

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, IonContent, HeaderComponent, FooterComponent],
  template: `
    <app-header></app-header>
    <div class="page-content">
      <section class="page-head">
        <div class="pm-container">
          <span class="eyebrow">MARKET ANALYTICS</span>
          <h1>Know where the money is</h1>
          <p>Live platform activity from selljustcode, plus research on ride-hailing markets by country. Search a country, compare markets, then customise your Super App for the best one.</p>
        </div>
      </section>

      <section class="pm-section">
        <div class="pm-container">
          <!-- Live platform stats (Firestore, updates in real time) -->
          <div class="panel live-panel">
            <div class="live-head">
              <h3>Live on selljustcode <span class="live-dot" *ngIf="liveReady()"></span></h3>
              <span class="live-note" *ngIf="!liveReady()">Connecting to live data…</span>
            </div>
            <div class="cards">
              <div class="card">
                <span class="card-label">Products live</span>
                <strong class="card-value">{{ liveProducts() }}</strong>
                <span class="card-sub">in the catalogue right now</span>
              </div>
              <div class="card">
                <span class="card-label">Total sales</span>
                <strong class="card-value">{{ liveSales() }}</strong>
                <span class="card-sub">across all products</span>
              </div>
              <div class="card">
                <span class="card-label">Product visits</span>
                <strong class="card-value">{{ liveVisits() }}</strong>
                <span class="card-sub">recorded views</span>
              </div>
              <div class="card">
                <span class="card-label">Recent visitors</span>
                <strong class="card-value">{{ recentVisits().length }}</strong>
                <span class="card-sub">{{ visitsNote() }}</span>
              </div>
            </div>
            <div class="visits" *ngIf="recentVisits().length">
              <div class="visit-row" *ngFor="let v of recentVisits().slice(0, 6)">
                <span>🌍 {{ v.city || 'Unknown city' }}, {{ v.country || 'Unknown' }}</span>
                <span class="visit-time">{{ visitTime(v) }}</span>
              </div>
            </div>
          </div>

          <!-- Search & sort markets -->
          <div class="toolbar">
            <input type="search" [(ngModel)]="query" placeholder="Search countries… e.g. Nigeria" class="search-input">
            <select [(ngModel)]="sortBy" class="sort-select" aria-label="Sort markets">
              <option value="market">Sort: Market size</option>
              <option value="growth">Sort: Growth</option>
              <option value="smartphone">Sort: Smartphone use</option>
              <option value="digital">Sort: Digital payments</option>
            </select>
          </div>

          <div class="region-row">
            <button *ngFor="let r of filteredRegions()" (click)="selected = r.key" [class.active]="selected === r.key" class="region-btn">{{ r.label }}</button>
            <span class="no-results" *ngIf="!filteredRegions().length">No countries match “{{ query }}”.</span>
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

          <!-- Comparison table -->
          <div class="panel table-panel">
            <h3>All markets compared</h3>
            <div class="table-wrap">
              <table>
                <thead>
                  <tr><th>Country</th><th>Market</th><th>Growth</th><th>Typical fare</th><th>Smartphones</th><th>Digital pay</th></tr>
                </thead>
                <tbody>
                  <tr *ngFor="let r of filteredRegions()" (click)="selected = r.key" [class.active-row]="selected === r.key">
                    <td><strong>{{ r.label }}</strong></td>
                    <td>USD {{ data[r.key].marketUsdBn }}bn</td>
                    <td>{{ data[r.key].growthPct }}%</td>
                    <td>{{ data[r.key].avgFare }}</td>
                    <td>{{ data[r.key].smartphonePct }}%</td>
                    <td>{{ data[r.key].digitalPayPct }}%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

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
            Live platform numbers update in real time from selljustcode's database. Market figures are indicative planning
            estimates compiled for product research — validate with licensed local data (national statistics, GSMA, Statista) before investing.
          </p>

          <div class="center-row">
            <a routerLink="/configure" class="pm-btn pm-btn-primary cta-lg">Customize your app for this market</a>
          </div>
        </div>
      </section>
      <app-footer></app-footer>
    </div>
  `,
  styles: [`
    .page-head { padding: 56px 0 8px; text-align: center; }
    .eyebrow { display: inline-block; font-size: 12px; font-weight: 800; letter-spacing: 2px; color: #6366F1; background: rgba(99,102,241,.1); padding: 6px 14px; border-radius: 999px; margin-bottom: 16px; }
    .page-head h1 { font-size: clamp(1.9rem, 4vw, 2.8rem); font-weight: 800; letter-spacing: -0.02em; margin: 0 0 12px; }
    .page-head p { color: var(--pm-text-secondary); max-width: 680px; margin: 0 auto; line-height: 1.6; }
    .panel { background: var(--pm-surface); border: 1px solid var(--pm-border-light); border-radius: 20px; padding: 24px; margin-bottom: 20px; }
    .panel h3 { margin: 0 0 16px; }
    .live-head { display: flex; align-items: center; gap: 10px; justify-content: space-between; }
    .live-dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #22C55E; box-shadow: 0 0 0 0 rgba(34,197,94,.5); animation: pulse-dot 1.8s infinite; vertical-align: middle; margin-left: 6px; }
    @keyframes pulse-dot { 70% { box-shadow: 0 0 0 8px rgba(34,197,94,0); } 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0); } }
    .live-note { color: var(--pm-text-secondary); font-size: .88rem; }
    .visits { border-top: 1px solid var(--pm-border-light); padding-top: 14px; margin-top: 4px; display: flex; flex-direction: column; gap: 8px; }
    .visit-row { display: flex; justify-content: space-between; gap: 12px; font-size: .92rem; }
    .visit-time { color: var(--pm-text-secondary); white-space: nowrap; }
    .toolbar { display: flex; gap: 12px; flex-wrap: wrap; margin: 8px 0 18px; }
    .search-input { flex: 1; min-width: 230px; padding: 13px 16px; border-radius: 999px; border: 1.5px solid var(--pm-border); background: var(--pm-surface); font: inherit; font-size: .95rem; }
    .search-input:focus { outline: none; border-color: #6366F1; box-shadow: 0 0 0 3px rgba(99,102,241,.15); }
    .sort-select { padding: 13px 16px; border-radius: 999px; border: 1.5px solid var(--pm-border); background: var(--pm-surface); font: inherit; font-size: .92rem; }
    .region-row { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 24px; }
    .region-btn { padding: 10px 20px; border-radius: 999px; border: 1.5px solid var(--pm-border); background: var(--pm-surface); font: inherit; font-weight: 700; font-size: .92rem; cursor: pointer; transition: all .2s ease; }
    .region-btn:hover { border-color: #6366F1; }
    .region-btn.active { background: linear-gradient(135deg,#6366F1,#A855F7); color: #fff; border-color: transparent; }
    .no-results { color: var(--pm-text-secondary); align-self: center; }
    .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 20px; }
    .live-panel .cards { margin-bottom: 14px; }
    .card { background: var(--pm-surface); border: 1px solid var(--pm-border-light); border-radius: 20px; padding: 22px; display: flex; flex-direction: column; gap: 6px; }
    .live-panel .card { background: var(--pm-surface-muted, #F8FAFC); }
    .card-label { font-size: .78rem; font-weight: 700; letter-spacing: .6px; text-transform: uppercase; color: var(--pm-text-secondary); }
    .card-value { font-size: 1.9rem; font-weight: 800; letter-spacing: -0.02em; }
    .card-sub { color: var(--pm-text-secondary); font-size: .85rem; }
    .bar-row { display: grid; grid-template-columns: 220px 1fr 52px; gap: 14px; align-items: center; margin-bottom: 12px; font-size: .92rem; }
    @media (max-width: 620px) { .bar-row { grid-template-columns: 1fr; gap: 6px; } }
    .bar { height: 14px; border-radius: 999px; background: #E2E8F0; overflow: hidden; }
    .fill { height: 100%; border-radius: 999px; transition: width .6s ease; }
    .fill.digital { background: linear-gradient(90deg,#6366F1,#A855F7); }
    .fill.cash { background: linear-gradient(90deg,#F59E0B,#F97316); }
    .tip { margin: 14px 0 0; color: var(--pm-text-secondary); line-height: 1.6; }
    .table-wrap { overflow-x: auto; }
    table { width: 100%; border-collapse: collapse; font-size: .93rem; min-width: 560px; }
    th, td { text-align: left; padding: 11px 12px; border-bottom: 1px solid var(--pm-border-light); }
    th { color: var(--pm-text-secondary); font-size: .78rem; text-transform: uppercase; letter-spacing: .6px; }
    tbody tr { cursor: pointer; }
    tbody tr:hover { background: var(--pm-surface-muted, #F8FAFC); }
    tbody tr.active-row { background: rgba(99,102,241,.08); }
    .practice-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
    .practice-grid > div { display: flex; flex-direction: column; gap: 4px; }
    .practice-grid span { color: var(--pm-text-secondary); font-size: .92rem; line-height: 1.55; }
    .disclaimer { font-size: .82rem; color: var(--pm-text-secondary); max-width: 760px; margin: 0 auto 8px; text-align: center; line-height: 1.6; }
    .center-row { text-align: center; margin: 28px 0 8px; }
    .cta-lg { padding: 14px 26px; font-size: 1rem; border-radius: 999px; }
  `]
})
export class AnalyticsComponent implements OnInit, OnDestroy {
  private firestore = inject(Firestore);
  private subs: Subscription[] = [];

  selected = 'NG';
  query = '';
  sortBy: 'market' | 'growth' | 'smartphone' | 'digital' = 'market';

  liveReady = signal(false);
  liveProducts = signal(0);
  liveSales = signal(0);
  liveVisits = signal(0);
  recentVisits = signal<Visit[]>([]);
  visitsRestricted = signal(false);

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

  filteredRegions = computed(() => {
    const q = this.query.trim().toLowerCase();
    const list = this.regions.filter(r => !q || r.label.toLowerCase().includes(q));
    const key = {
      market: (r: { key: string }) => this.data[r.key].marketUsdBn,
      growth: (r: { key: string }) => this.data[r.key].growthPct,
      smartphone: (r: { key: string }) => this.data[r.key].smartphonePct,
      digital: (r: { key: string }) => this.data[r.key].digitalPayPct,
    }[this.sortBy];
    return [...list].sort((a, b) => key(b) - key(a));
  });

  get current(): RegionData { return this.data[this.selected]; }

  visitsNote(): string {
    if (this.visitsRestricted()) return 'login as admin to see visitor locations';
    return 'latest product views, live';
  }

  visitTime(v: Visit): string {
    const d = this.toDate(v.timestamp);
    return d ? d.toLocaleString() : '';
  }

  private toDate(v: any): Date | null {
    if (!v) return null;
    if (v instanceof Date) return v;
    if (typeof v.toDate === 'function') { try { return v.toDate(); } catch { return null; } }
    if (typeof v.seconds === 'number') return new Date(v.seconds * 1000);
    const d = new Date(v);
    return isNaN(d.getTime()) ? null : d;
  }

  ngOnInit() {
    // Live catalogue stats from Firestore (updates in real time).
    const productsQuery = query(collection(this.firestore, 'products'));
    this.subs.push(
      collectionData(productsQuery, { idField: 'id' }).subscribe({
        next: (docs: any[]) => {
          this.liveProducts.set(docs.length);
          this.liveSales.set(docs.reduce((s, p) => s + (Number(p.totalSales) || 0), 0));
          this.liveVisits.set(docs.reduce((s, p) => s + (Number(p.totalVisits) || 0), 0));
          this.liveReady.set(true);
        },
        error: () => this.liveReady.set(true),
      })
    );

    // Latest visitor locations (best effort — may be admin-restricted by rules).
    const visitsQuery = query(collection(this.firestore, 'site_analytics'), orderBy('timestamp', 'desc'), limit(25));
    this.subs.push(
      collectionData(visitsQuery, { idField: 'id' }).subscribe({
        next: (docs: any[]) => this.recentVisits.set(docs as Visit[]),
        error: () => this.visitsRestricted.set(true),
      })
    );
  }

  ngOnDestroy() {
    this.subs.forEach(s => s.unsubscribe());
  }

  practices = [
    { title: 'Start with one city', text: 'Concentrate drivers in a single city first. Liquidity — a car always nearby — is what makes riders come back.' },
    { title: 'Price transparently', text: 'Show the fare before booking, in local currency, with no surprises at drop-off.' },
    { title: 'Pay drivers predictably', text: 'Clear weekly payouts and visible earnings keep good drivers on your platform.' },
    { title: 'Safety sells', text: 'Live trip sharing, driver ratings and in-app chat increase trust and repeat bookings.' },
    { title: 'Local payments first', text: 'Support the payment method your market already uses — mobile money, bank transfer, cards or cash.' },
    { title: 'Measure weekly', text: 'Track completed trips, acceptance rate, average fare and rider repeat rate from your Admin app every week.' },
  ];
}
