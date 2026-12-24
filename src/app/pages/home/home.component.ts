import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IonContent } from '@ionic/angular/standalone';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { MarketplaceService } from '../../services/marketplace.service';
import { SeoService } from '../../services/seo.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, IonContent, HeaderComponent, FooterComponent, ProductCardComponent],
  template: `
    <app-header></app-header>
    <div class="page-content">
    <!-- ═══ HERO SECTION ═══ -->
    <section class="hero">
      <div class="pm-container hero-content">
        <h1 class="hero-title fade-in-up">
          <span class="hero-gradient-text">selljustcode</span>
        </h1>
        <p class="hero-subtitle fade-in-up">
          We don't just sell code—we ensure you can launch it. Buy and sell complete business solutions with the world's most comprehensive, AI-assisted deployment guides.
        </p>

        <!-- Search Bar -->
        <div class="pm-search-bar hero-search fade-in-up">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" stroke-width="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input type="text" placeholder="Search templates, scripts, plugins..." [(ngModel)]="searchQuery" (keyup.enter)="goSearch()" />
          <button (click)="goSearch()">Search</button>
        </div>

        <!-- Popular tags -->
        <div class="hero-tags fade-in-up">
          <span class="tag-label">Popular:</span>
          <a *ngFor="let tag of popularTags" routerLink="/browse" [queryParams]="{q: tag}" class="hero-tag">{{ tag }}</a>
        </div>
      </div>
    </section>



    <!-- Super App banner -->
    <section class="pm-section superapp-banner">
      <div class="pm-container">
        <div class="banner-card">
          <div>
            <span class="banner-eyebrow">READY-TO-LAUNCH BUSINESS</span>
            <h2>Buy the complete ride-hailing &amp; delivery Super App</h2>
            <p>Rider, Driver, Vendor, Admin and Dispatch — put your name, logo and colours on all five, build your APKs, and start trading.</p>
          </div>
          <div class="banner-actions">
            <a routerLink="/superapp" class="pm-btn pm-btn-outline">See what's included</a>
            <a routerLink="/configure" class="pm-btn pm-btn-primary">Customize &amp; build yours</a>
            <a routerLink="/analytics" class="pm-btn pm-btn-outline">Market analytics</a>
          </div>
        </div>
      </div>
    </section>
    <!-- ═══ ALL PRODUCTS (Debug: EmptyState Removed) ═══ -->
    <section class="pm-section">
      <div class="pm-container">
        <div class="section-header">
          <div>
            <h2 class="pm-heading-lg">Latest Products</h2>
          </div>
          <a routerLink="/browse" class="pm-btn pm-btn-outline pm-btn-sm">View All →</a>
        </div>
        @if (!marketplace.initialLoadComplete()) {
          <div class="products-grid stagger-children">
            @for (i of [1,2,3,4,5,6,7,8]; track i) {
              <div class="product-skeleton" style="background:var(--pm-surface); border-radius:var(--pm-radius-lg); height:330px; animation: pulse 1.5s infinite;">
                <div style="height:160px; background:var(--pm-surface-muted); width:100%;"></div>
                <div style="padding:16px;">
                  <div style="height:20px; background:var(--pm-surface-muted); width:70%; margin-bottom:12px;"></div>
                  <div style="height:14px; background:var(--pm-surface-muted); width:100%; margin-bottom:8px;"></div>
                  <div style="height:14px; background:var(--pm-surface-muted); width:80%; margin-bottom:20px;"></div>
                  <div style="height:24px; background:var(--pm-surface-muted); width:40%;"></div>
                </div>
              </div>
            }
          </div>
        }
        @else {
          <div class="products-grid stagger-children">
            @for (product of marketplace.products().slice(0, 12); track product.id) {
              <app-product-card [product]="product"></app-product-card>
            }
          </div>
        }
      </div>
    </section>
    <app-footer></app-footer>
    </div>

    
  `,
  styles: [`
    /* ═══ HERO ═══ */
    .hero {
      position: relative;
      padding: 40px 0 30px;
      overflow: hidden;
      background: linear-gradient(180deg, #ffffff 0%, #F0F0FF 100%);
    }

    .hero-content {
      position: relative;
      z-index: 1;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .hero-title {
      font-size: 2.5rem;
      font-weight: 800;
      line-height: 1.1;
      color: var(--pm-text-primary);
      margin: 0 0 10px;
      letter-spacing: -0.03em;
    }
    .hero-gradient-text {
      background: linear-gradient(135deg, #6366F1 0%, #A855F7 40%, #EC4899 80%, #F97316 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: gradientShift 4s ease infinite;
    }

    .hero-subtitle {
      font-size: 1rem;
      color: var(--pm-text-secondary);
      max-width: 560px;
      margin: 0 0 20px;
      line-height: 1.6;
    }

    .hero-search {
      margin-bottom: 20px;
    }

    .hero-tags {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
      justify-content: center;
    }
    .tag-label {
      font-size: 0.8rem;
      color: var(--pm-text-muted);
      font-weight: 500;
    }
    .hero-tag {
      padding: 4px 14px;
      background: rgba(99, 102, 241, 0.06);
      border: 1px solid rgba(99, 102, 241, 0.12);
      border-radius: var(--pm-radius-full);
      font-size: 0.8rem;
      font-weight: 500;
      color: var(--pm-text-secondary);
      text-decoration: none;
      transition: all var(--pm-transition-fast);
    }
    .hero-tag:hover {
      background: rgba(99, 102, 241, 0.12);
      color: var(--ion-color-primary);
      border-color: var(--ion-color-primary);
    }

    /* ═══ SECTION HEADER ═══ */
    .section-header {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      margin-bottom: 24px;
      gap: 16px;
    }
    .section-header h2 { margin: 0 0 4px; }
    .section-header p { margin: 0; }



    /* ═══ PRODUCTS GRID ═══ */
    .products-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
    }

    /* ═══ RESPONSIVE ═══ */
    @media (max-width: 1024px) {
      .products-grid { grid-template-columns: repeat(3, 1fr); }
    }
    @media (max-width: 768px) {
      .hero-title { font-size: 2rem; }
      .products-grid { grid-template-columns: repeat(2, 1fr); gap: 16px; }
      .categories-grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 480px) {
      .products-grid { grid-template-columns: 1fr; }
    }
    .superapp-banner { padding-top: 8px; }
    .banner-card { display: flex; justify-content: space-between; align-items: center; gap: 28px; flex-wrap: wrap; padding: 34px; border-radius: 24px; color: #fff; background: linear-gradient(120deg, #312E81 0%, #6366F1 45%, #A855F7 100%); }
    .banner-eyebrow { font-size: 11px; font-weight: 800; letter-spacing: 2px; opacity: .85; }
    .banner-card h2 { margin: 10px 0 10px; font-size: clamp(1.4rem, 3vw, 2rem); letter-spacing: -0.02em; }
    .banner-card p { margin: 0; max-width: 560px; line-height: 1.6; opacity: .92; }
    .banner-actions { display: flex; gap: 10px; flex-wrap: wrap; }
    .banner-actions .pm-btn-outline { background: rgba(255,255,255,.14); color: #fff; border-color: rgba(255,255,255,.5); }
  `]
})
export class HomeComponent implements OnInit {
  marketplace = inject(MarketplaceService);
  private seo = inject(SeoService);
  private router = inject(Router);
  searchQuery = '';

  popularTags = ['SaaS Boilerplate', 'Super App', 'Ride Booking', 'PvP Multiplayer', 'EdTech LMS'];

  ngOnInit() {
    this.seo.updateTitle('');
    this.seo.updateDescription("selljustcode is a new modern marketplace for complete business solutions. We don't just sell premium source code—we ensure you can launch it with the world's best AI-assisted deployment guides.");
  }

  goSearch() {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/browse'], { queryParams: { q: this.searchQuery } });
    }
  }
}
