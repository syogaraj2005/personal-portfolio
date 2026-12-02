import {
  Component,
  Input,
  OnInit,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  HostListener,
  NgZone,
  inject,
  signal
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PortfolioService } from '../../services/portfolio.service';
import { ShowcaseProject } from '../../data/projects-data';

export interface SkillBadgeItem {
  id: string;
  name: string;
  subtitle: string;
  gradient: string;
  glow: string;
  accentColor: string;
}

export interface ExperienceLineItem {
  title: string;
  description: string;
}

export interface CertificateItem {
  title: string;
  authority: string;
  year: string;
}

@Component({
  selector: 'app-about-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './about-layout.component.html',
  styleUrl: './about-layout.component.css'
})
export class AboutLayoutComponent implements OnInit, AfterViewInit, OnDestroy {
  @Input() embeddedMode = false;
  @ViewChild('arcTextA') arcTextA?: ElementRef<SVGTextPathElement>;
  @ViewChild('arcTextB') arcTextB?: ElementRef<SVGTextPathElement>;

  private hostRef = inject(ElementRef<HTMLElement>);
  private router = inject(Router);
  private ngZone = inject(NgZone);
  private portfolioService = inject(PortfolioService);

  menuOpen = signal<boolean>(false);
  activePolicy = signal<'privacy' | 'terms' | 'cookies' | null>(null);
  hoveredSkill = signal<string | null>(null);
  scrollProgress = signal<number>(0);

  readonly apiConnected = this.portfolioService.apiConnected;
  readonly portfolioVisits = this.portfolioService.portfolioVisits;
  readonly projectsSignal = this.portfolioService.projectsList;

  private rafId: number | null = null;
  private gsapCtx: gsap.Context | null = null;
  private destroyed = false;
  private textWidth = 3760;
  private marqueeOffset = 0;

  @HostListener('window:scroll')
  onScrollProgress(): void {
    if (!this.embeddedMode || typeof window === 'undefined' || typeof document === 'undefined') return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
    this.scrollProgress.set(ratio);
  }

  readonly devPhotoSrc = 'assets/yogaraj-about-dev.png';
  readonly suitPhotoRedSrc = 'assets/yogaraj-about-suit-red.png';

  readonly windLeaves: Array<{
    left: string;
    top: string;
    scale: number;
    delay: string;
    duration: string;
    arc: 'a' | 'b' | 'c';
    tone: 'lime' | 'emerald' | 'olive';
  }> = [
    { left: '15%', top: '12%', scale: 1.0, delay: '-0.6s', duration: '4.4s', arc: 'a', tone: 'lime' },
    { left: '18%', top: '24%', scale: 0.82, delay: '-2.3s', duration: '5.1s', arc: 'b', tone: 'emerald' },
    { left: '11%', top: '8%', scale: 0.92, delay: '-3.8s', duration: '4.8s', arc: 'c', tone: 'lime' },
    { left: '20%', top: '16%', scale: 0.74, delay: '-1.4s', duration: '5.7s', arc: 'a', tone: 'olive' },
    { left: '13%', top: '28%', scale: 0.88, delay: '-4.2s', duration: '4.6s', arc: 'b', tone: 'lime' },
    { left: '19%', top: '31%', scale: 0.7, delay: '-2.9s', duration: '6.0s', arc: 'c', tone: 'emerald' },
    { left: '9%', top: '19%', scale: 0.8, delay: '-5.1s', duration: '5.4s', arc: 'a', tone: 'emerald' },
    { left: '16%', top: '7%', scale: 0.96, delay: '-1.9s', duration: '4.9s', arc: 'b', tone: 'lime' },
    { left: '14%', top: '35%', scale: 0.72, delay: '-3.1s', duration: '5.5s', arc: 'c', tone: 'olive' }
  ];

  readonly paragraphs: string[] = [
    'Building software has never felt like just writing code to me. Its just how I turn ideas into reality.',
    'Ive always been drawn to engineering solutions that are clean and thoughtful—systems that feel fast, reliable, and intuitive. Thats why I enjoy everything from Java, Python & Flask backends to React JS, HTML/CSS UI, and MySQL databases.',
    'Right now Im pursuing B.E. Computer Science Engineering in India while crafting full-stack web apps and sharpening my OOPs & problem-solving fundamentals.'
  ];

  readonly education = {
    degree: 'B.E. Computer Science and Engineering',
    college: 'Shree Venkateshwara Hi-Tech Engineering College',
    period: '2023 - 2027',
    collegeLogo: 'assets/svhec-logo.png'
  };

  readonly skillBadges: SkillBadgeItem[] = [
    {
      id: 'java',
      name: 'Java',
      subtitle: 'Core Java & OOPs',
      gradient: 'linear-gradient(145deg, #2b1305 0%, #140802 100%)',
      glow: 'rgba(248, 152, 32, 0.35)',
      accentColor: '#f89820'
    },
    {
      id: 'js',
      name: 'JavaScript',
      subtitle: 'Modern ES6+ Web Logic',
      gradient: 'linear-gradient(145deg, #2c2505 0%, #131002 100%)',
      glow: 'rgba(247, 223, 30, 0.35)',
      accentColor: '#f7df1e'
    },
    {
      id: 'python',
      name: 'Python',
      subtitle: 'Scripting & AI Backends',
      gradient: 'linear-gradient(145deg, #0c2238 0%, #05101c 100%)',
      glow: 'rgba(75, 155, 229, 0.36)',
      accentColor: '#4b9be5'
    },
    {
      id: 'html',
      name: 'HTML5',
      subtitle: 'Semantic Web Markup',
      gradient: 'linear-gradient(145deg, #381205 0%, #170602 100%)',
      glow: 'rgba(241, 101, 41, 0.36)',
      accentColor: '#f16529'
    },
    {
      id: 'css',
      name: 'CSS3',
      subtitle: 'Grid, Flex & Animations',
      gradient: 'linear-gradient(145deg, #071d38 0%, #020b18 100%)',
      glow: 'rgba(41, 169, 223, 0.36)',
      accentColor: '#29a9df'
    },
    {
      id: 'react',
      name: 'React',
      subtitle: 'Component UI & Hooks',
      gradient: 'linear-gradient(145deg, #06202b 0%, #020d12 100%)',
      glow: 'rgba(97, 218, 251, 0.38)',
      accentColor: '#61dafb'
    },
    {
      id: 'tailwind',
      name: 'Tailwind CSS',
      subtitle: 'Utility-First Styling',
      gradient: 'linear-gradient(145deg, #052230 0%, #020e14 100%)',
      glow: 'rgba(56, 189, 248, 0.36)',
      accentColor: '#38bdf8'
    },
    {
      id: 'springboot',
      name: 'Spring Boot',
      subtitle: 'Java Microservices',
      gradient: 'linear-gradient(145deg, #0c2912 0%, #041207 100%)',
      glow: 'rgba(109, 179, 63, 0.38)',
      accentColor: '#6db33f'
    },
    {
      id: 'restapi',
      name: 'REST API',
      subtitle: 'Backend Endpoints & JSON',
      gradient: 'linear-gradient(145deg, #331906 0%, #140902 100%)',
      glow: 'rgba(251, 146, 60, 0.38)',
      accentColor: '#fb923c'
    },
    {
      id: 'flask',
      name: 'Flask',
      subtitle: 'Python Web APIs',
      gradient: 'linear-gradient(145deg, #1f1f24 0%, #0c0c0f 100%)',
      glow: 'rgba(255, 255, 255, 0.25)',
      accentColor: '#f5f5f5'
    },
    {
      id: 'mysql',
      name: 'MySQL',
      subtitle: 'Relational Databases',
      gradient: 'linear-gradient(145deg, #06212b 0%, #020c10 100%)',
      glow: 'rgba(0, 163, 204, 0.35)',
      accentColor: '#22b8dc'
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      subtitle: 'NoSQL Document Store',
      gradient: 'linear-gradient(145deg, #072916 0%, #021209 100%)',
      glow: 'rgba(74, 222, 128, 0.36)',
      accentColor: '#4ade80'
    },
    {
      id: 'redis',
      name: 'Redis',
      subtitle: 'In-Memory Caching',
      gradient: 'linear-gradient(145deg, #380b0e 0%, #170305 100%)',
      glow: 'rgba(239, 68, 68, 0.38)',
      accentColor: '#f43f5e'
    },
    {
      id: 'firebase',
      name: 'Firebase',
      subtitle: 'Auth, DB & Cloud Hosting',
      gradient: 'linear-gradient(145deg, #361b05 0%, #170a01 100%)',
      glow: 'rgba(245, 158, 11, 0.38)',
      accentColor: '#fbbf24'
    },
    {
      id: 'postman',
      name: 'Postman',
      subtitle: 'API Testing & Docs',
      gradient: 'linear-gradient(145deg, #381307 0%, #170702 100%)',
      glow: 'rgba(249, 115, 22, 0.38)',
      accentColor: '#f97316'
    },
    {
      id: 'gcloud',
      name: 'Google Cloud',
      subtitle: 'Cloud Infra & Deploy',
      gradient: 'linear-gradient(145deg, #0a1f3d 0%, #030b1a 100%)',
      glow: 'rgba(96, 165, 250, 0.38)',
      accentColor: '#60a5fa'
    },
    {
      id: 'streamlit',
      name: 'Streamlit',
      subtitle: 'Python AI Data Apps',
      gradient: 'linear-gradient(145deg, #331e08 0%, #170c02 100%)',
      glow: 'rgba(251, 191, 36, 0.36)',
      accentColor: '#fbbf24'
    },
    {
      id: 'cohere',
      name: 'Cohere AI',
      subtitle: 'LLM & NLP Inference',
      gradient: 'linear-gradient(145deg, #330c24 0%, #14040e 100%)',
      glow: 'rgba(244, 114, 182, 0.38)',
      accentColor: '#f472b6'
    },
    {
      id: 'opencv',
      name: 'OpenCV',
      subtitle: 'Computer Vision',
      gradient: 'linear-gradient(145deg, #0d1f2d 0%, #050d14 100%)',
      glow: 'rgba(56, 189, 248, 0.34)',
      accentColor: '#7dd3fc'
    },
    {
      id: 'oops',
      name: 'OOPs',
      subtitle: 'Clean Object Design',
      gradient: 'linear-gradient(145deg, #240e38 0%, #0f0518 100%)',
      glow: 'rgba(192, 132, 252, 0.36)',
      accentColor: '#c084fc'
    },
    {
      id: 'git',
      name: 'Git',
      subtitle: 'Version Control',
      gradient: 'linear-gradient(145deg, #33100a 0%, #140503 100%)',
      glow: 'rgba(240, 80, 51, 0.36)',
      accentColor: '#f05033'
    },
    {
      id: 'github',
      name: 'GitHub',
      subtitle: 'Repos & Collaboration',
      gradient: 'linear-gradient(145deg, #161922 0%, #08090d 100%)',
      glow: 'rgba(255, 255, 255, 0.25)',
      accentColor: '#ffffff'
    },
    {
      id: 'vscode',
      name: 'VS Code',
      subtitle: 'Primary Code Editor',
      gradient: 'linear-gradient(145deg, #061c36 0%, #020a16 100%)',
      glow: 'rgba(34, 166, 242, 0.38)',
      accentColor: '#22a6f2'
    },
    {
      id: 'docker',
      name: 'Docker',
      subtitle: 'Containers & DevOps',
      gradient: 'linear-gradient(145deg, #062238 0%, #020c18 100%)',
      glow: 'rgba(36, 150, 237, 0.38)',
      accentColor: '#2496ed'
    }
  ];

  readonly experiences: ExperienceLineItem[] = [
    {
      title: 'Consistent Problem Solving',
      description: 'Practicing DSA and competitive problem solving on LeetCode.'
    },
    {
      title: 'Full-Stack Project Development',
      description: 'Built real-world applications across frontend, backend, databases, and AI.'
    },
    {
      title: 'Hackathon Participation',
      description: 'Participated in technical hackathons and collaborative software development challenges.'
    },
    {
      title: 'Industry Internship',
      description: 'Gained practical industry exposure through professional internship experience.'
    }
  ];

  get projects(): ShowcaseProject[] {
    return this.projectsSignal();
  }

  readonly certificates: CertificateItem[] = [
    {
      title: 'Java Full Stack Development',
      authority: 'Certification Authority',
      year: '2024'
    },
    {
      title: 'SQL & Relational Databases',
      authority: 'Certification Authority',
      year: '2025'
    },
    {
      title: 'Prompt Engineering',
      authority: 'Technical Platform',
      year: '2026'
    }
  ];

  readonly navLinks = [
    { num: '01', label: 'Home', route: '/' },
    { num: '02', label: 'About', route: '/about' },
    { num: '03', label: 'Studio', route: '/about/experience' },
    { num: '04', label: 'Projects', route: '/about/projects' },
    { num: '05', label: 'Contact', route: '/about/interests' }
  ];

  ngOnInit(): void {
    if (!this.embeddedMode) {
      this.handleRouteScroll(this.router.url);

      this.router.events
        .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
        .subscribe((e) => {
          if (!this.embeddedMode) {
            this.handleRouteScroll(e.urlAfterRedirects || e.url);
          }
        });
    }
  }

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reducedMotion) return;

    const measure = () => {
      const elA = this.arcTextA?.nativeElement;
      if (elA && typeof elA.getComputedTextLength === 'function') {
        const len = elA.getComputedTextLength();
        if (len > 200) {
          this.textWidth = len;
        }
      }
    };

    measure();
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!this.destroyed) {
          measure();
        }
      });
    }

    this.ngZone.runOutsideAngular(() => {
      let lastTime = performance.now();
      const speedPxPerSec = 135;

      const tick = (now: number) => {
        if (this.destroyed) return;
        const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
        lastTime = now;

        this.marqueeOffset -= speedPxPerSec * dt;
        if (this.marqueeOffset <= -this.textWidth) {
          this.marqueeOffset += this.textWidth;
        }

        const elA = this.arcTextA?.nativeElement;
        const elB = this.arcTextB?.nativeElement;
        if (elA && elB) {
          elA.setAttribute('startOffset', this.marqueeOffset.toFixed(2));
          elB.setAttribute('startOffset', (this.marqueeOffset + this.textWidth).toFixed(2));
        }

        this.rafId = requestAnimationFrame(tick);
      };

      this.rafId = requestAnimationFrame(tick);
      this.initScrollAnimations();
    });
  }

  private initScrollAnimations(): void {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    gsap.registerPlugin(ScrollTrigger);

    this.gsapCtx = gsap.context(() => {
      // Page 1: About Section Reveal
      gsap.from('.page1-paper-screen .illustrator-selection-frame', {
        scrollTrigger: { trigger: '#about-page-1', start: 'top 90%', once: true },
        opacity: 0,
        y: 28,
        scale: 0.96,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });

      gsap.from('.col-hello-edu > *', {
        scrollTrigger: { trigger: '#about-page-1', start: 'top 90%', once: true },
        opacity: 0,
        y: 20,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });

      gsap.from('.skill-squircle-card', {
        scrollTrigger: { trigger: '.skills-icon-grid', start: 'top 92%', once: true },
        opacity: 0,
        y: 14,
        scale: 0.85,
        duration: 0.45,
        stagger: 0.022,
        ease: 'back.out(1.4)',
        clearProps: 'transform,opacity'
      });

      gsap.from('.exp-entry', {
        scrollTrigger: { trigger: '.exp-stack', start: 'top 94%', once: true },
        opacity: 0,
        y: 16,
        duration: 0.55,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      });

      // Page 2: Studio Portrait & Handwritten Certifications Reveal
      gsap.from('.suit-red-portrait-stage', {
        scrollTrigger: { trigger: '#studio-section', start: 'top 90%', once: true },
        opacity: 0,
        y: 36,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });

      gsap.from('.cert-pen-line', {
        scrollTrigger: { trigger: '.studio-certs-note', start: 'top 92%', once: true },
        opacity: 0,
        x: -18,
        duration: 0.55,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'opacity'
      });

      gsap.from('.black-pen-svg', {
        scrollTrigger: { trigger: '.studio-certs-note', start: 'top 92%', once: true },
        opacity: 0,
        x: 24,
        y: -14,
        duration: 0.7,
        delay: 0.25,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });

      // Page 3: Polaroid Project Cards Spring Entrance
      gsap.from('.polaroid-card', {
        scrollTrigger: { trigger: '.polaroid-projects-grid', start: 'top 92%', once: true },
        opacity: 0,
        y: 32,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });

      // Page 4: Illustrated THANKYOU & Black Footer Reveal
      gsap.from('.thankyou-illustrated-img', {
        scrollTrigger: { trigger: '#contact-footer', start: 'top 92%', once: true },
        opacity: 0,
        y: 22,
        scale: 0.94,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });

      gsap.from('.bf-col', {
        scrollTrigger: { trigger: '.contact-black-footer', start: 'top 96%', once: true },
        opacity: 0,
        y: 22,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      });
    }, this.hostRef.nativeElement);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!this.destroyed) ScrollTrigger.refresh();
      });
    }
    setTimeout(() => {
      if (!this.destroyed) ScrollTrigger.refresh();
    }, 350);
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.gsapCtx?.revert();
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
    }
  }

  private handleRouteScroll(url: string): void {
    if (typeof window === 'undefined') return;
    if (url.includes('projects')) {
      setTimeout(() => this.scrollToSection('studio-projects-band'), 100);
    } else if (url.includes('interests')) {
      setTimeout(() => this.scrollToSection('contact-footer'), 100);
    } else if (url.includes('experience')) {
      setTimeout(() => this.scrollToSection('studio-section'), 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  @HostListener('window:keydown.escape')
  onEscape(): void {
    if (this.activePolicy()) {
      this.activePolicy.set(null);
      return;
    }
    if (this.menuOpen()) {
      this.menuOpen.set(false);
    }
  }

  openPolicy(policy: 'privacy' | 'terms' | 'cookies'): void {
    this.activePolicy.set(policy);
  }

  closePolicy(): void {
    this.activePolicy.set(null);
  }

  goToFooterSection(sectionId: string, fallbackRoute: string): void {
    if (typeof document !== 'undefined') {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    this.router.navigateByUrl(fallbackRoute);
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  navigateTo(route: string): void {
    this.closeMenu();
    if (route === '/about/projects' && this.router.url.includes('/about')) {
      this.scrollToSection('studio-projects-band');
      return;
    }
    if (route === '/about/interests' && this.router.url.includes('/about')) {
      this.scrollToSection('contact-footer');
      return;
    }
    if (route === '/about/experience' && this.router.url.includes('/about')) {
      this.scrollToSection('studio-section');
      return;
    }
    this.router.navigateByUrl(route);
  }

  scrollToSection(id: string): void {
    if (typeof document === 'undefined') return;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  openResume(): void {
    this.closeMenu();
    this.portfolioService.openResumeModal();
  }

  scrollToTopPage(): void {
    if (!this.embeddedMode) {
      this.router.navigateByUrl('/');
      return;
    }
    if (typeof document !== 'undefined') {
      const homeEl = document.getElementById('home-hero-root');
      if (homeEl) {
        homeEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
