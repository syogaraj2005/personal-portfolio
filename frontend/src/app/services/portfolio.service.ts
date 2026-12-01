import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { PROJECTS_DATA, ShowcaseProject } from '../data/projects-data';

export interface ProjectMetrics {
  views: number;
  likes: number;
}

export interface ShowcaseProjectWithMetrics extends ShowcaseProject {
  metrics?: ProjectMetrics;
}

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactSubmissionResponse {
  success: boolean;
  message: string;
  data?: {
    referenceId: string;
    createdAt: string;
  };
}

export interface TechIcon {
  name: string;
  tagline: string;
  category: string;
  svgPath: string;
  level: string;
  delay: string;
  positionClass: string;
}

export interface SocialLink {
  platform: string;
  username: string;
  url: string;
  svgIcon: string;
}

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private http = inject(HttpClient);
  private hydrated = false;
  readonly profile = {
    name: 'Yogaraj S',
    firstName: 'Yogaraj',
    lastName: 'S',
    heading: "HELLO, I'M YOGARAJ S",
    email: 'syogaraj2005@gmail.com',
    phone: '+91 9363145633',
    location: 'Tirupur, Tamil Nadu, India',
    degree: 'B.E. Computer Science and Engineering',
    college: 'Shree Venkateshwara Hi-Tech Engineering College, Erode',
    graduationYear: 2027,
    cgpa: '7.2 / 10',
    resumePdf: 'YOGARAJ_S_Resume.pdf',
    description: "I'm a passionate Computer Science Engineering student interested in developing modern web applications and creating innovative digital experiences.",
    roles: [
      'Java Full Stack Developer',
      'Angular Developer',
      'Frontend Developer',
      'Software Developer'
    ],
    technicalSkills: [
      'Java',
      'HTML',
      'CSS',
      'JavaScript',
      'Angular',
      'Node.js',
      'Express.js',
      'MySQL'
    ]
  };

  readonly socialLinks: SocialLink[] = [
    {
      platform: 'GitHub',
      username: 'syogaraj2005',
      url: 'https://github.com/syogaraj2005',
      svgIcon: 'github'
    },
    {
      platform: 'LinkedIn',
      username: 'yogaraj-s2005',
      url: 'https://linkedin.com/in/yogaraj-s2005',
      svgIcon: 'linkedin'
    },
    {
      platform: 'Instagram',
      username: 'yogaraj-s2005',
      url: 'https://instagram.com/yogaraj-s2005',
      svgIcon: 'instagram'
    }
  ];

  readonly techIcons: TechIcon[] = [
    {
      name: 'HTML5',
      tagline: 'Semantic Markup',
      category: 'Frontend',
      svgPath: 'html',
      level: 'Advanced',
      delay: '0s',
      positionClass: 'tech-pos-html'
    },
    {
      name: 'CSS3',
      tagline: 'Modern Styling',
      category: 'Frontend',
      svgPath: 'css',
      level: 'Advanced',
      delay: '0.4s',
      positionClass: 'tech-pos-css'
    },
    {
      name: 'JavaScript',
      tagline: 'ES6+ & Dynamics',
      category: 'Frontend / Scripting',
      svgPath: 'javascript',
      level: 'Advanced',
      delay: '0.8s',
      positionClass: 'tech-pos-js'
    },
    {
      name: 'Angular',
      tagline: 'Component Architecture',
      category: 'Framework',
      svgPath: 'angular',
      level: 'Core Specialization',
      delay: '1.2s',
      positionClass: 'tech-pos-angular'
    },
    {
      name: 'Node.js',
      tagline: 'Event-Driven Runtime',
      category: 'Backend',
      svgPath: 'nodejs',
      level: 'Backend Architecture',
      delay: '1.6s',
      positionClass: 'tech-pos-node'
    },
    {
      name: 'Express.js',
      tagline: 'RESTful API Services',
      category: 'Backend',
      svgPath: 'express',
      level: 'API Design',
      delay: '2.0s',
      positionClass: 'tech-pos-express'
    }
  ];

  activeSection = signal<string>('home');

  aboutAnimationTrigger = signal<number>(0);

  isResumeModalOpen = signal<boolean>(false);

  apiConnected = signal<boolean>(false);

  portfolioVisits = signal<number>(142);

  projectsList = signal<ShowcaseProject[]>(PROJECTS_DATA);

  projectMetrics = signal<Record<string, ProjectMetrics>>({});

  constructor() {
    if (typeof window !== 'undefined') {
      this.hydrateFromBackend();
    }
  }

  hydrateFromBackend(): void {
    if (this.hydrated || typeof window === 'undefined') return;
    this.hydrated = true;

    this.http
      .get<{
        success: boolean;
        data?: {
          projects?: ShowcaseProjectWithMetrics[];
          stats?: { portfolioVisits?: number };
        };
      }>('/api/portfolio')
      .pipe(
        catchError(() => of(null))
      )
      .subscribe((res) => {
        if (!res?.success || !res.data) return;

        this.apiConnected.set(true);
        if (typeof res.data.stats?.portfolioVisits === 'number') {
          this.portfolioVisits.set(res.data.stats.portfolioVisits);
        }

        if (Array.isArray(res.data.projects) && res.data.projects.length > 0) {
          this.projectsList.set(res.data.projects);
          const metricsMap: Record<string, ProjectMetrics> = {};
          res.data.projects.forEach((p) => {
            if (p.metrics) {
              metricsMap[p.id] = p.metrics;
            }
          });
          this.projectMetrics.set(metricsMap);
        }

        // Record single visit per browser session
        try {
          if (!sessionStorage.getItem('portfolio_visit_logged')) {
            sessionStorage.setItem('portfolio_visit_logged', '1');
            this.http
              .post<{ success: boolean; data?: { portfolioVisits: number } }>('/api/stats/visit', {})
              .pipe(catchError(() => of(null)))
              .subscribe((visitRes) => {
                if (visitRes?.success && typeof visitRes.data?.portfolioVisits === 'number') {
                  this.portfolioVisits.set(visitRes.data.portfolioVisits);
                }
              });
          }
        } catch {
          // Ignore storage restrictions
        }
      });
  }

  getMetricsForProject(projectId: string): ProjectMetrics {
    return this.projectMetrics()[projectId] || { views: 24, likes: 8 };
  }

  trackProjectView(projectId: string): void {
    if (typeof window === 'undefined') return;
    this.http
      .post<{ success: boolean; data?: { metrics: ProjectMetrics } }>(`/api/projects/${projectId}/interact`, {
        action: 'view'
      })
      .pipe(catchError(() => of(null)))
      .subscribe((res) => {
        if (res?.success && res.data?.metrics) {
          this.projectMetrics.update((prev) => ({
            ...prev,
            [projectId]: res.data!.metrics
          }));
        }
      });
  }

  likeProject(projectId: string): Observable<{ success: boolean; data?: { metrics: ProjectMetrics } } | null> {
    const current = this.getMetricsForProject(projectId);
    this.projectMetrics.update((prev) => ({
      ...prev,
      [projectId]: { ...current, likes: current.likes + 1 }
    }));

    return this.http
      .post<{ success: boolean; data?: { metrics: ProjectMetrics } }>(`/api/projects/${projectId}/interact`, {
        action: 'like'
      })
      .pipe(
        tap((res) => {
          if (res?.success && res.data?.metrics) {
            this.projectMetrics.update((prev) => ({
              ...prev,
              [projectId]: res.data!.metrics
            }));
          }
        }),
        catchError(() => of(null))
      );
  }

  submitContactMessage(payload: ContactSubmissionPayload): Observable<ContactSubmissionResponse> {
    return this.http.post<ContactSubmissionResponse>('/api/contact', payload);
  }

  triggerAboutAnimation(): void {
    this.aboutAnimationTrigger.set(Date.now());
  }

  openResumeModal(): void {
    this.isResumeModalOpen.set(true);
    document.body.style.overflow = 'hidden';
  }

  closeResumeModal(): void {
    this.isResumeModalOpen.set(false);
    document.body.style.overflow = 'auto';
  }
}
