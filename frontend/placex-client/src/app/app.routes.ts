
import { Routes } from '@angular/router';
import { roleGuard } from './role.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then(m => m.Home)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.Login)
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register/register').then(m => m.Register)
  },
  {
    path: 'student/dashboard',
    canActivate: [roleGuard(['Student'])],
    loadComponent: () =>
      import('./student/dashboard/dashboard').then(m => m.Dashboard)
  },
  {
    path: 'recruiter/dashboard',
    canActivate: [roleGuard(['Recruiter'])],
    loadComponent: () =>
      import('./recruiter/dashboard/dashboard').then(m => m.Dashboard)
  },
  {
    path: 'admin/dashboard',
    canActivate: [roleGuard(['Admin'])],
    loadComponent: () =>
      import('./admin/dashboard/dashboard').then(m => m.Dashboard)
  },
  { path: '**', redirectTo: '' }
];
