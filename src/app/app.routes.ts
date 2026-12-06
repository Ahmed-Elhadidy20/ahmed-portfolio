import type { Routes } from '@angular/router';

/**
 * The site keeps the single scrolling home page and adds one route per project.
 * Detail pages are lazy so the home bundle stays as small as it is today.
 */
export const routes: Routes = [
  {
    path: 'work/:id',
    loadComponent: () =>
      import('./ui/project-detail').then((m) => m.ProjectDetailComponent),
    title: 'Project — Ahmed Elhadidy',
  },
  { path: '', pathMatch: 'full', children: [] },
  { path: '**', redirectTo: '' },
];
