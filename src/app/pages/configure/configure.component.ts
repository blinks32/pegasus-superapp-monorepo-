import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonContent } from '@ionic/angular/standalone';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { HeaderComponent } from '../../components/header/header.component';
import { FooterComponent } from '../../components/footer/footer.component';

interface AppPreview {
  key: string;
  label: string;
  icon: string;
  nameField: string;
  url: string;
}

@Component({
  selector: 'app-configure',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, IonContent, HeaderComponent, FooterComponent],
  template: `
    <app-header></app-header>
    <div class="page-content">
      <section class="page-head">
        <div class="pm-container">
          <span class="eyebrow">CUSTOMIZE YOUR BUSINESS</span>
          <h1>Make it yours in two minutes</h1>
          <p>Your name, logo and colours are applied to all five apps. Watch the live preview update as you type, then download your configuration or request your branded APK build.</p>
        </div>
      </section>

      <section class="pm-section">
        <div class="pm-container layout">
          <!-- Form -->
          <form class="panel" (ngSubmit)="downloadConfig()">
            <h2>Your brand</h2>

            <label class="field">
              <span>Business / app name</span>
              <input type="text" [(ngModel)]="cfg.businessName" name="businessName" placeholder="e.g. LagosRide" maxlength="40" required>
            </label>

            <label class="field">
              <span>Tagline</span>
              <input type="text" [(ngModel)]="cfg.tagline" name="tagline" placeholder="e.g. Rides you can trust" maxlength="90">
            </label>

            <div class="field">
              <span>Logo</span>
              <div class="logo-row">
                <img *ngIf="logoDataUrl" [src]="logoDataUrl" class="logo-preview" alt="Your logo">
                <div *ngIf="!logoDataUrl" class="logo-preview placeholder" [style.background]="cfg.primaryColor">{{ initial }}</div>
                <label class="pm-btn pm-btn-outline pm-btn-sm file-btn">
                  Upload logo
                  <input type="file" accept="image/*" (change)="onLogo($event)" hidden>
                </label>
                <button type="button" class="link-btn" *ngIf="logoDataUrl" (click)="clearLogo()">Remove</button>
              </div>
              <small>Shown in every app header. The final logo is applied during the app build.</small>
            </div>

            <label class="field">
              <span>Brand colour</span>
              <div class="color-row">
                <input type="color" [(ngModel)]="cfg.primaryColor" name="primaryColor">
                <input type="text" [(ngModel)]="cfg.primaryColor" name="primaryColorText" class="color-text">
                <button type="button" class="swatch" *ngFor="let c of presets" [style.background]="c" (click)="cfg.primaryColor = c" [attr.aria-label]="'Preset colour ' + c"></button>
              </div>
            </label>

            <div class="grid2">
              <label class="field">
                <span>Currency</span>
                <select [(ngModel)]="cfg.currency" name="currency">
                  <option value="NGN">NGN - Nigerian Naira</option>
                  <option value="KES">KES - Kenyan Shilling</option>
                  <option value="GHS">GHS - Ghana Cedi</option>
                  <option value="ZAR">ZAR - South African Rand</option>
                  <option value="USD">USD - US Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                  <option value="AED">AED - UAE Dirham</option>
                </select>
              </label>
              <label class="field">
                <span>Country</span>
                <input type="text" [(ngModel)]="cfg.country" name="country" placeholder="e.g. Nigeria" maxlength="60">
              </label>
            </div>

            <div class="grid2">
              <label class="field">
                <span>Support email</span>
                <input type="email" [(ngModel)]="cfg.supportEmail" name="supportEmail" placeholder="support@yourbusiness.com">
              </label>
              <label class="field">
                <span>Support phone</span>
                <input type="tel" [(ngModel)]="cfg.supportPhone" name="supportPhone" placeholder="+234 ...">
              </label>
            </div>

            <h2 class="mt">App names <small>(optional - defaults to your business name + app)</small></h2>
            <div class="grid2">
              <label class="field" *ngFor="let a of previews">
                <span>{{ a.label }}</span>
                <input type="text" [(ngModel)]="cfg[a.nameField]" [name]="a.nameField" maxlength="40">
              </label>
            </div>

            <h2 class="mt">Build your APKs</h2>
            <p class="hint">
              Download your configuration, then send the build request. We apply your branding, compile the Android apps and email you the download links to test on real phones.
            </p>
            <div class="actions">
              <button type="submit" class="pm-btn pm-btn-primary">Download configuration</button>
              <button type="button" class="pm-btn pm-btn-outline" (click)="requestBuild()">Request APK build</button>
              <a routerLink="/analytics" class="pm-btn pm-btn-outline">Check your market first</a>
              <a routerLink="/pricing" class="pm-btn pm-btn-outline">See pricing</a>
            </div>
            <p class="saved" *ngIf="savedMsg">{{ savedMsg }}</p>
          </form>

          <!-- Live previews -->
          <div class="previews">
            <div class="preview-head">
              <h2>Live preview</h2>
              <p class="preview-note">This is the real running app. Your brand name, colour and logo are shown in the phone header above it.</p>
            </div>

            <div class="app-tabs">
              <button type="button" class="app-tab" *ngFor="let a of previews; let i = index" [class.active]="selected === i" (click)="selected = i">
                <span class="tab-icon">{{ a.icon }}</span>
                <span>{{ displayName(a) }}</span>
              </button>
            </div>

            <div class="phone-frame" *ngIf="previews[selected] as a">
              <div class="phone-notch"></div>
              <div class="phone-head" [style.background]="cfg.primaryColor">
                <img *ngIf="logoDataUrl" [src]="logoDataUrl" class="mini-logo" alt="">
                <span *ngIf="!logoDataUrl" class="mini-logo fallback">{{ initial }}</span>
                <div class="head-text">
                  <strong>{{ displayName(a) }}</strong>
                  <small>{{ cfg.tagline || a.label }}</small>
                </div>
              </div>
              <div class="iframe-wrap">
                <iframe [src]="safeUrl(a.url)" [title]="a.label + ' live preview'" loading="lazy" referrerpolicy="no-referrer"></iframe>
              </div>
              <div class="phone-foot">
                <a [href]="a.url" target="_blank" rel="noopener" class="open-link">Open {{ a.label }} in new tab &rarr;</a>
              </div>
            </div>

            <p class="preview-disclaimer">The live app above is the real demo. Your name, colour and logo will be baked into the built app you receive.</p>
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
    .page-head p { color: var(--pm-text-secondary); max-width: 640px; margin: 0 auto; line-height: 1.6; }
    .layout { display: grid; grid-template-columns: minmax(320px, 480px) 1fr; gap: 28px; align-items: start; }
    @media (max-width: 960px) { .layout { grid-template-columns: 1fr; } }
    .panel { background: var(--pm-surface); border: 1px solid var(--pm-border-light); border-radius: 24px; padding: 28px 24px; display: flex; flex-direction: column; gap: 16px; position: sticky; top: 96px; }
    @media (max-width: 960px) { .panel { position: static; } }
    .panel h2 { margin: 0; font-size: 1.15rem; }
    .panel h2.mt { margin-top: 10px; }
    .panel h2 small { font-weight: 500; color: var(--pm-text-secondary); font-size: .8rem; }
    .field { display: flex; flex-direction: column; gap: 6px; font-size: .9rem; font-weight: 600; }
    .field > span { color: var(--pm-text-secondary); font-size: .82rem; }
    .field input, .field select { padding: 12px 14px; border-radius: 12px; border: 1.5px solid var(--pm-border); background: var(--pm-surface); font: inherit; font-size: .95rem; width: 100%; }
    .field input:focus, .field select:focus { outline: none; border-color: #6366F1; box-shadow: 0 0 0 3px rgba(99,102,241,.15); }
    .field small { font-weight: 400; color: var(--pm-text-secondary); }
    .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
    @media (max-width: 520px) { .grid2 { grid-template-columns: 1fr; } }
    .logo-row { display: flex; align-items: center; gap: 12px; }
    .logo-preview { width: 52px; height: 52px; border-radius: 14px; object-fit: cover; }
    .logo-preview.placeholder { display: grid; place-items: center; color: #fff; font-weight: 800; font-size: 22px; }
    .file-btn { cursor: pointer; }
    .link-btn { background: none; border: none; color: #6366F1; cursor: pointer; font: inherit; font-size: .88rem; padding: 4px; }
    .color-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
    .color-row input[type=color] { width: 48px; height: 42px; padding: 2px; }
    .color-text { flex: 1; min-width: 110px; }
    .swatch { width: 30px; height: 30px; border-radius: 50%; border: 2px solid #fff; box-shadow: 0 1px 4px rgba(0,0,0,.25); cursor: pointer; padding: 0; }
    .hint { color: var(--pm-text-secondary); font-size: .92rem; line-height: 1.6; margin: 0; }
    .actions { display: flex; gap: 10px; flex-wrap: wrap; }
    .saved { color: #16A34A; font-size: .9rem; margin: 0; }
    .preview-head h2 { margin: 4px 0 6px; font-size: 1.15rem; }
    .preview-note { margin: 0 0 14px; color: var(--pm-text-secondary); font-size: .92rem; line-height: 1.5; }
    .app-tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 18px; }
    .app-tab { display: inline-flex; align-items: center; gap: 8px; padding: 10px 14px; border-radius: 999px; border: 1.5px solid var(--pm-border); background: var(--pm-surface); font: inherit; font-weight: 700; font-size: .88rem; cursor: pointer; transition: all .2s ease; }
    .app-tab:hover { border-color: #6366F1; }
    .app-tab.active { background: linear-gradient(135deg,#6366F1,#A855F7); color: #fff; border-color: transparent; }
    .tab-icon { font-size: 16px; line-height: 1; }
    .phone-frame { max-width: 420px; margin: 0 auto; border: 10px solid #111827; border-bottom-width: 14px; border-radius: 40px; overflow: hidden; background: #fff; box-shadow: 0 24px 60px rgba(0,0,0,.18); }
    .phone-notch { width: 38%; height: 26px; margin: 0 auto; background: #111827; border-radius: 0 0 18px 18px; }
    .phone-head { display: flex; align-items: center; gap: 10px; padding: 14px 16px; color: #fff; }
    .mini-logo { width: 36px; height: 36px; border-radius: 10px; object-fit: cover; background: rgba(255,255,255,.2); }
    .mini-logo.fallback { display: grid; place-items: center; font-weight: 800; }
    .head-text { display: flex; flex-direction: column; line-height: 1.25; min-width: 0; }
    .head-text strong { font-size: .95rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .head-text small { font-size: .72rem; opacity: .85; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .iframe-wrap { height: 640px; background: #f1f5f9; }
    .iframe-wrap iframe { width: 100%; height: 100%; border: 0; background: #fff; }
    .phone-foot { padding: 10px 14px; text-align: center; border-top: 1px solid var(--pm-border-light); background: #fff; }
    .open-link { font-size: .85rem; font-weight: 700; color: #6366F1; text-decoration: none; }
    .preview-disclaimer { margin-top: 14px; text-align: center; color: var(--pm-text-secondary); font-size: .85rem; line-height: 1.5; }
  `]
})
export class ConfigureComponent {
  cfg: any = {
    businessName: '',
    tagline: '',
    primaryColor: '#3880ff',
    currency: 'NGN',
    country: 'Nigeria',
    supportEmail: '',
    supportPhone: '',
    riderName: '',
    driverName: '',
    vendorName: '',
    adminName: '',
    dispatchName: '',
  };

  presets = ['#3880ff', '#8a2be2', '#10b981', '#0077bb', '#ff9800', '#e91e63', '#111827'];
  logoDataUrl: string | null = null;
  savedMsg = '';
  selected = 0;
  private urlCache = new Map<string, SafeResourceUrl>();

  previews: AppPreview[] = [
    { key: 'rider', label: 'Rider App', icon: '🚖', nameField: 'riderName', url: 'https://rider-mono.vercel.app' },
    { key: 'driver', label: 'Driver App', icon: '🚗', nameField: 'driverName', url: 'https://driver-mono.vercel.app' },
    { key: 'vendor', label: 'Vendor App', icon: '🏪', nameField: 'vendorName', url: 'https://vendormono.vercel.app' },
    { key: 'admin', label: 'Admin App', icon: '🛠️', nameField: 'adminName', url: 'https://admin-mono-two.vercel.app' },
    { key: 'dispatch', label: 'Dispatch App', icon: '🎧', nameField: 'dispatchName', url: 'https://pegasus-superapp-monorepo-9tuw.vercel.app' },
  ];

  constructor(private sanitizer: DomSanitizer) {}

  safeUrl(url: string): SafeResourceUrl {
    const cached = this.urlCache.get(url);
    if (cached) return cached;
    const safe = this.sanitizer.bypassSecurityTrustResourceUrl(url);
    this.urlCache.set(url, safe);
    return safe;
  }

  get initial(): string {
    return (this.cfg.businessName || 'P').trim().charAt(0).toUpperCase() || 'P';
  }

  displayName(a: AppPreview): string {
    const custom = (this.cfg[a.nameField] || '').trim();
    if (custom) return custom;
    const base = (this.cfg.businessName || '').trim();
    return base ? `${base} ${a.label.split(' ')[0]}` : `Pegasus ${a.label.split(' ')[0]}`;
  }

  onLogo(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { this.savedMsg = 'Logo is too large - please use an image under 2 MB.'; return; }
    const reader = new FileReader();
    reader.onload = () => { this.logoDataUrl = String(reader.result); this.savedMsg = ''; };
    reader.readAsDataURL(file);
  }

  clearLogo() { this.logoDataUrl = null; }

  buildConfig() {
    return {
      ...this.cfg,
      logo: this.logoDataUrl ? '(included - applied at build time)' : null,
      apps: this.previews.map(a => ({ key: a.key, appName: this.displayName(a), demoUrl: a.url })),
      requestedAt: new Date().toISOString(),
    };
  }

  downloadConfig() {
    const blob = new Blob([JSON.stringify(this.buildConfig(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'superapp-configuration.json';
    a.click();
    URL.revokeObjectURL(url);
    this.savedMsg = 'Configuration downloaded. Send it with your build request below.';
  }

  requestBuild() {
    const cfg = this.buildConfig();
    try {
      const key = 'superappBuildRequests';
      const list = JSON.parse(localStorage.getItem(key) || '[]');
      list.unshift({ at: cfg.requestedAt, businessName: cfg.businessName || 'Pegasus', currency: cfg.currency });
      localStorage.setItem(key, JSON.stringify(list.slice(0, 10)));
    } catch { /* storage unavailable */ }

    const subject = encodeURIComponent(`Super App APK build request - ${cfg.businessName || 'Pegasus'}`);
    const body = encodeURIComponent(
      `Hello SellJustCode team,\n\nPlease build my branded Super App APKs with this configuration:\n\n${JSON.stringify(cfg, null, 2)}\n\nBusiness contact:\nEmail: ${cfg.supportEmail}\nPhone: ${cfg.supportPhone}\n`
    );
    this.savedMsg = 'Opening your email app with the request ready to send - just press Send. We reply with your APK download links.';
    window.location.href = `mailto:chndth@gmail.com?subject=${subject}&body=${body}`;
  }
}
