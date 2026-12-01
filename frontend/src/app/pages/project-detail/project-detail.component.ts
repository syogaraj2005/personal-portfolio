import { Component, OnInit, OnDestroy, HostListener, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { PROJECTS_DATA, ShowcaseProject } from '../../data/projects-data';
import { PortfolioService } from '../../services/portfolio.service';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.css'
})
export class ProjectDetailComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private portfolioService = inject(PortfolioService);

  private paramSub?: Subscription;

  readonly allProjects = PROJECTS_DATA;
  currentId = signal<string>(PROJECTS_DATA[0].id);
  menuOpen = signal<boolean>(false);
  likedIds = signal<Record<string, boolean>>({});

  readonly project = computed<ShowcaseProject>(() => {
    const found = this.allProjects.find((p) => p.id === this.currentId());
    return found ?? this.allProjects[0];
  });

  readonly metrics = computed(() =>
    this.portfolioService.getMetricsForProject(this.project().id)
  );

  readonly isLiked = computed<boolean>(() =>
    !!this.likedIds()[this.project().id]
  );

  readonly currentIndex = computed<number>(() =>
    this.allProjects.findIndex((p) => p.id === this.project().id)
  );

  readonly prevProject = computed<ShowcaseProject>(() => {
    const idx = this.currentIndex();
    return this.allProjects[(idx - 1 + this.allProjects.length) % this.allProjects.length];
  });

  readonly nextProject = computed<ShowcaseProject>(() => {
    const idx = this.currentIndex();
    return this.allProjects[(idx + 1) % this.allProjects.length];
  });

  readonly navLinks = [
    { num: '01', label: 'Home', route: '/' },
    { num: '02', label: 'About', route: '/about/overview' },
    { num: '03', label: 'Studio', route: '/about/experience' },
    { num: '04', label: 'Projects', route: '/about/projects' },
    { num: '05', label: 'Contact', route: '/about/interests' }
  ];

  ngOnInit(): void {
    this.paramSub = this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      const targetId = id && this.allProjects.some((p) => p.id === id) ? id : this.allProjects[0].id;
      this.currentId.set(targetId);
      this.portfolioService.trackProjectView(targetId);

      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  onAppreciateProject(): void {
    const id = this.project().id;
    if (this.likedIds()[id]) return;
    this.likedIds.update((prev) => ({ ...prev, [id]: true }));
    this.portfolioService.likeProject(id).subscribe();
  }

  ngOnDestroy(): void {
    this.paramSub?.unsubscribe();
  }

  @HostListener('window:keydown.escape')
  onEscape(): void {
    if (this.menuOpen()) {
      this.menuOpen.set(false);
    }
  }

  toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  backToProjects(): void {
    this.router.navigateByUrl('/about/projects');
  }

  navigateTo(route: string): void {
    this.closeMenu();
    this.router.navigateByUrl(route);
  }

  openResume(): void {
    this.closeMenu();
    this.portfolioService.openResumeModal();
  }
}
