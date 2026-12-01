import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'Yogaraj S — Personal Portfolio'
  },
  {
    path: 'about',
    loadChildren: () =>
      import('./components/about-section/about.routes').then((m) => m.ABOUT_ROUTES)
  },
  {
    path: 'projects/:id',
    loadComponent: () =>
      import('./pages/project-detail/project-detail.component').then((m) => m.ProjectDetailComponent),
    title: 'Project Details — Yogaraj S'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
