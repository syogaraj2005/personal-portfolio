import { Routes } from '@angular/router';
import { AboutLayoutComponent } from './about-layout.component';

export const ABOUT_ROUTES: Routes = [
  {
    path: '',
    component: AboutLayoutComponent,
    title: 'About — Yogaraj S'
  },
  {
    path: 'overview',
    component: AboutLayoutComponent,
    title: 'About — Yogaraj S'
  },
  {
    path: 'story',
    component: AboutLayoutComponent,
    title: 'About — Yogaraj S'
  },
  {
    path: 'skills',
    component: AboutLayoutComponent,
    title: 'Skills — Yogaraj S'
  },
  {
    path: 'education',
    component: AboutLayoutComponent,
    title: 'Education — Yogaraj S'
  },
  {
    path: 'projects',
    component: AboutLayoutComponent,
    title: 'Projects — Yogaraj S'
  },
  {
    path: 'experience',
    component: AboutLayoutComponent,
    title: 'Experience & Studio — Yogaraj S'
  },
  {
    path: 'interests',
    component: AboutLayoutComponent,
    title: 'Contact & Studio — Yogaraj S'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
