import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { HeroComponent, HERO_CONFIG } from './components/hero/hero.component';
import { PreloaderComponent } from './components/preloader/preloader.component';
import { AboutLayoutComponent } from './components/about-section/about-layout.component';
import { ProjectDetailComponent } from './pages/project-detail/project-detail.component';
import { PROJECTS_DATA } from './data/projects-data';
import { PortfolioService } from './services/portfolio.service';

describe('Portfolio Full Application Test Suite', () => {
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    window.scrollTo = () => {};
    await TestBed.configureTestingModule({
      imports: [App, PreloaderComponent, HeroComponent, AboutLayoutComponent, ProjectDetailComponent],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.match('/api/portfolio');
    httpMock.verify();
  });

  it('creates App shell with router-outlet and resume modal (and no legacy header)', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(fixture.componentInstance.title).toBe('Yogaraj S — Personal Portfolio');
    expect(el.querySelector('app-preloader')).toBeTruthy();
    expect(el.querySelector('router-outlet')).toBeTruthy();
    expect(el.querySelector('app-resume-modal')).toBeTruthy();
    expect(el.querySelector('app-header')).toBeNull();
  });

  it('renders 0-100 Preloader with editorial counter, status label, and 100% completion transition', () => {
    const fixture = TestBed.createComponent(PreloaderComponent);
    fixture.detectChanges();
    const cmp = fixture.componentInstance;
    const el = fixture.nativeElement as HTMLElement;

    expect(cmp.progress()).toBeGreaterThanOrEqual(0);
    expect(cmp.progress()).toBeLessThanOrEqual(100);
    expect(el.querySelector('.counter-digits')).toBeTruthy();
    expect(el.querySelector('.loader-meta')?.textContent?.trim()).toBe('PORTFOLIO OF YOGARAJ S');

    cmp.progress.set(100);
    fixture.detectChanges();
    expect(cmp.formattedProgress).toBe('100');
    expect(cmp.statusLabel).toBe('READY');
  });

  it('renders Home Hero with single-word portfolio text, real signature asset, and 5 nav items including Studio', () => {
    const fixture = TestBed.createComponent(HeroComponent);
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;

    expect(HERO_CONFIG.signatureImgSrc).toBe('assets/yogaraj-signature.png');
    expect(HERO_CONFIG.navLinks.length).toBe(5);
    expect(HERO_CONFIG.navLinks.some((n) => n.label === 'Studio')).toBe(true);
    expect(el.querySelector('.hero-standard-brand')?.textContent?.trim()).toBe('PORTFOLIO OF YOGARAJ S');
    expect(el.querySelectorAll('.echo-top-1, .echo-top-2, .echo-bot-1, .echo-bot-2').length).toBe(0);
    expect(el.querySelector('.handwritten-signature-img')).toBeTruthy();

    fixture.componentInstance.toggleMenu();
    fixture.detectChanges();
    expect(fixture.componentInstance.menuOpen()).toBe(true);

    fixture.componentInstance.onEscape();
    fixture.detectChanges();
    expect(fixture.componentInstance.menuOpen()).toBe(false);
  });

  it('renders AboutLayout with 24 skills (including Docker), 4 experiences, 3 handwritten certifications, THANKYOU illustration, and clean black footer', () => {
    const fixture = TestBed.createComponent(AboutLayoutComponent);
    fixture.detectChanges();
    const cmp = fixture.componentInstance;
    const el = fixture.nativeElement as HTMLElement;

    expect(cmp.skillBadges.length).toBe(24);
    expect(cmp.skillBadges.some((s) => /docker/i.test(s.name))).toBe(true);
    expect(cmp.experiences.length).toBe(4);
    expect(cmp.certificates.length).toBe(3);
    expect(cmp.navLinks.some((n) => n.label === 'Studio')).toBe(true);

    expect(el.querySelector('.bf-status-pill')).toBeNull();
    expect(el.querySelector('.bf-message-btn')).toBeNull();
    expect(el.querySelector('.bf-copyright')?.textContent).toContain('2026 Yogaraj S. All rights reserved.');
    expect(el.querySelector('.bf-location-tag')?.textContent).toContain('Tirupur, Tamil Nadu, India');
    expect(el.querySelector('.thankyou-illustrated-img')).toBeTruthy();
    expect(el.querySelector('.thankyou-tree-sway-layer')).toBeTruthy();
    expect(el.querySelector('.thankyou-wind-breeze')).toBeTruthy();
    expect(el.querySelectorAll('.wind-leaf').length).toBeGreaterThanOrEqual(8);
    expect(el.querySelector('.black-pen-svg')).toBeTruthy();
    expect(el.querySelector('.edu-college-logo')?.getAttribute('src')).toBe('assets/svhec-logo.png');
    expect(el.querySelector('.edu-period')?.textContent?.trim()).toBe('2023 - 2027');

    cmp.openPolicy('privacy');
    fixture.detectChanges();
    expect(el.querySelector('.bf-policy-overlay')).toBeTruthy();
    cmp.onEscape();
    fixture.detectChanges();
    expect(el.querySelector('.bf-policy-overlay')).toBeNull();
  });

  it('validates all 6 ShowcaseProject website URLs and ProjectDetail Appreciate interaction', () => {
    expect(PROJECTS_DATA.length).toBe(6);
    const byId = Object.fromEntries(PROJECTS_DATA.map((p) => [p.id, p]));
    expect(byId['techmart'].websiteUrl).toBe('https://techmart.fly.dev/');
    expect(byId['bookmind'].websiteUrl).toBe('https://bookshare-app.onrender.com/');
    expect(byId['tn-ridex-pro'].websiteUrl).toBe('https://ridex-tn-pro.onrender.com/profile');
    expect(byId['career-copilot'].websiteUrl).toBe('https://career-copilot-9ihc.onrender.com/');
    expect(byId['ai-interview-bot'].websiteUrl).toBe(
      'https://github.com/syogaraj2005/Interview-AI-bot/blob/main/project.py'
    );
    expect(byId['vehicle-rental'].websiteUrl).toBe(
      'https://github.com/syogaraj2005/vehicle-rental-management/blob/main/vehicle.java'
    );

    const fixture = TestBed.createComponent(ProjectDetailComponent);
    fixture.detectChanges();
    httpMock.match('/api/projects/techmart/interact');

    const cmp = fixture.componentInstance;
    const likesBefore = cmp.metrics().likes;
    cmp.onAppreciateProject();
    const likeReq = httpMock.expectOne('/api/projects/techmart/interact');
    expect(likeReq.request.method).toBe('POST');
    expect(likeReq.request.body).toEqual({ action: 'like' });
    likeReq.flush({ success: true, data: { metrics: { views: 25, likes: likesBefore + 1 } } });

    expect(cmp.isLiked()).toBe(true);
    expect(cmp.metrics().likes).toBe(likesBefore + 1);
  });

  it('hydrates PortfolioService cleanly from /api/portfolio', () => {
    const svc = TestBed.inject(PortfolioService);
    const req = httpMock.expectOne('/api/portfolio');
    req.flush({
      success: true,
      data: {
        projects: PROJECTS_DATA.map((p) => ({ ...p, metrics: { views: 50, likes: 15 } })),
        stats: { portfolioVisits: 300 }
      }
    });

    const visitReq = httpMock.match('/api/stats/visit');
    visitReq.forEach((r) => r.flush({ success: true, data: { portfolioVisits: 301 } }));

    expect(svc.apiConnected()).toBe(true);
    expect(svc.portfolioVisits()).toBeGreaterThanOrEqual(300);
    expect(svc.getMetricsForProject('bookmind')).toEqual({ views: 50, likes: 15 });
  });
});
