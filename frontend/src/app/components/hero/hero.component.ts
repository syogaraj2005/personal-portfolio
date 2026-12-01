import {
  Component,
  OnInit,
  OnDestroy,
  HostListener,
  NgZone,
  inject,
  signal
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PortfolioService } from '../../services/portfolio.service';

export interface BottomSymbolConfig {
  id: 'starburst' | 'sparkle' | 'clover';
  label: string;
  route: string;
}

export interface NavDrawerLink {
  num: string;
  label: string;
  route: string;
}

export interface EditorialHeroConfig {
  roleTag: string;
  year: string;
  leftWord: string;
  rightWord: string;
  signatureName: string;
  signatureImgSrc: string;
  portraitSrc: string;
  portraitAlt: string;
  symbols: BottomSymbolConfig[];
  navLinks: NavDrawerLink[];
}

export const HERO_CONFIG: EditorialHeroConfig = {
  roleTag: 'SOFTWARE ENGINEER & DEVELOPER',
  year: '2026',
  leftWord: 'portf',
  rightWord: 'lio',
  signatureName: 'Yogaraj S Signature',
  signatureImgSrc: 'assets/yogaraj-signature.png',
  portraitSrc: 'assets/yogaraj-head-ink.png',
  portraitAlt: 'Yogaraj S — Illustrated Monochrome Portrait',
  symbols: [
    { id: 'starburst', label: 'About', route: '/about/overview' },
    { id: 'sparkle', label: 'Work', route: '/about/experience' },
    { id: 'clover', label: 'Contact', route: '/about/interests' }
  ],
  navLinks: [
    { num: '01', label: 'Home', route: '/' },
    { num: '02', label: 'About', route: '/about/overview' },
    { num: '03', label: 'Studio', route: '/about/experience' },
    { num: '04', label: 'Projects', route: '/about/projects' },
    { num: '05', label: 'Contact', route: '/about/interests' }
  ]
};

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent implements OnInit, OnDestroy {
  readonly config = HERO_CONFIG;

  private router = inject(Router);
  private ngZone = inject(NgZone);
  private portfolioService = inject(PortfolioService);

  isReady = signal<boolean>(false);
  hoveredSymbol = signal<string | null>(null);
  menuOpen = signal<boolean>(false);

  // Subtle print-layer mouse parallax (px)
  headParallaxX = signal<number>(0);
  headParallaxY = signal<number>(0);

  private targetX = 0;
  private targetY = 0;
  private currentX = 0;
  private currentY = 0;
  private rafId: number | null = null;
  private destroyed = false;
  private reducedMotion = false;

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      this.reducedMotion =
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    }

    setTimeout(() => {
      this.isReady.set(true);
    }, 60);

    if (!this.reducedMotion) {
      this.ngZone.runOutsideAngular(() => {
        this.runParallaxLoop();
      });
    }
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    if (this.reducedMotion || typeof window === 'undefined') return;
    if (window.innerWidth <= 768) return;
    this.targetX = (event.clientX / window.innerWidth) * 2 - 1;
    this.targetY = (event.clientY / window.innerHeight) * 2 - 1;
  }

  @HostListener('window:mouseleave')
  onMouseLeave(): void {
    this.targetX = 0;
    this.targetY = 0;
  }

  @HostListener('window:keydown.escape')
  onEscape(): void {
    if (this.menuOpen()) {
      this.closeMenu();
    }
  }

  private runParallaxLoop(): void {
    const tick = () => {
      if (this.destroyed) return;
      this.currentX += (this.targetX - this.currentX) * 0.08;
      this.currentY += (this.targetY - this.currentY) * 0.08;

      this.headParallaxX.set(this.currentX * 6);
      this.headParallaxY.set(this.currentY * 4);

      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  navigateTo(route: string): void {
    this.closeMenu();
    if (typeof document !== 'undefined') {
      const targetMap: Record<string, string> = {
        '/': 'home-hero-root',
        '/about': 'about-page-1',
        '/about/overview': 'about-page-1',
        '/about/story': 'about-page-1',
        '/about/skills': 'about-page-1',
        '/about/experience': 'studio-section',
        '/about/projects': 'studio-projects-band',
        '/about/interests': 'contact-footer'
      };
      const targetId = targetMap[route];
      if (targetId) {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
    }
    this.router.navigateByUrl(route);
  }

  openResume(): void {
    this.closeMenu();
    this.portfolioService.openResumeModal();
  }
}
