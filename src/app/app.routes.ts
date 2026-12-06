import type { Routes } from '@angular/router';
import { HomeComponent } from './ui/home';

const detail = () => import('./ui/project-detail').then((m) => m.ProjectDetailComponent);

/**
 * One page per language, so `/ar` and `/en` are real URLs that can be shared,
 * linked from a CV, and declared with hreflang. The bare paths keep working for
 * every link already out there.
 */
export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Ahmed Elhadidy — Front-end Developer (Angular)',
  },
  { path: 'work/:id', loadComponent: detail, title: 'Project — Ahmed Elhadidy' },
  {
    path: 'ar',
    data: { lang: 'ar' },
    children: [
      { path: '', component: HomeComponent, title: 'أحمد الحديدي — مطور واجهات Angular' },
      { path: 'work/:id', loadComponent: detail, title: 'مشروع — أحمد الحديدي' },
    ],
  },
  {
    path: 'en',
    data: { lang: 'en' },
    children: [
      { path: '', component: HomeComponent, title: 'Ahmed Elhadidy — Front-end Developer (Angular)' },
      { path: 'work/:id', loadComponent: detail, title: 'Project — Ahmed Elhadidy' },
    ],
  },
  { path: '**', redirectTo: '' },
];
