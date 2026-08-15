import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then((m) => m.LoginComponent) },
  {
    path: '',
    loadComponent: () => import('./layout/shell/shell.component').then((m) => m.ShellComponent),
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent) },
      { path: 'pacientes', loadComponent: () => import('./features/pacientes/pacientes-list/pacientes-list.component').then((m) => m.PacientesListComponent) },
      {
        path: 'medicos',
        loadComponent: () => import('./features/medicos/medicos-list/medicos-list.component').then((m) => m.MedicosListComponent),
        canActivate: [roleGuard(['admin', 'recepcionista'])],
      },
      {
        path: 'consultas',
        loadComponent: () => import('./features/consultas/consultas-list/consultas-list.component').then((m) => m.ConsultasListComponent),
        canActivate: [roleGuard(['admin', 'medico', 'recepcionista'])],
      },
      {
        path: 'internacoes',
        loadComponent: () => import('./features/internacoes/internacoes-list/internacoes-list.component').then((m) => m.InternacoesListComponent),
        canActivate: [roleGuard(['admin', 'medico', 'enfermeiro'])],
      },
      {
        path: 'relatorios',
        loadComponent: () => import('./features/relatorios/relatorios.component').then((m) => m.RelatoriosComponent),
        canActivate: [roleGuard(['admin', 'medico'])],
      },
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
