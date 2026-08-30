import { Routes } from '@angular/router';
import { authGuard, expertGuard, noAuthGuard } from './core/guards/auth.guard';
import { AppLayoutComponent } from './layout/app-layout/app-layout.component';
import { PublicLayoutComponent } from './layout/public-layout/public-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/landing/landing-page/landing-page.component').then(
            (m) => m.LandingPageComponent,
          ),
      },
      {
        path: 'secteurs',
        loadComponent: () =>
          import('./features/public/sectors/sectors-page.component').then((m) => m.SectorsPageComponent),
      },
      {
        path: 'secteurs/:slug',
        loadComponent: () =>
          import('./features/public/sectors/sector-detail.component').then(
            (m) => m.SectorDetailComponent,
          ),
      },
      {
        path: 'actualites',
        loadComponent: () =>
          import('./features/public/news/news-page.component').then((m) => m.NewsPageComponent),
      },
      {
        path: 'actualites/:id',
        loadComponent: () =>
          import('./features/public/news/news-detail.component').then((m) => m.NewsDetailComponent),
      },
      {
        path: 'evenements',
        loadComponent: () =>
          import('./features/public/events/events-page.component').then((m) => m.EventsPageComponent),
      },
      {
        path: 'evenements/:id',
        loadComponent: () =>
          import('./features/public/events/event-detail.component').then((m) => m.EventDetailComponent),
      },
      {
        path: 'investir-en-tunisie',
        loadComponent: () =>
          import('./features/public/invest/invest-page.component').then((m) => m.InvestPageComponent),
      },
      {
        path: 'dashboard/investor',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./features/public/role-workspace/role-workspace.component').then(
            (m) => m.RoleWorkspaceComponent,
          ),
        data: { workspace: 'investor' },
      },
      {
        path: 'dashboard/partner',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./features/public/role-workspace/role-workspace.component').then(
            (m) => m.RoleWorkspaceComponent,
          ),
        data: { workspace: 'partner' },
      },
      {
        path: 'dashboard/company',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./features/public/role-workspace/role-workspace.component').then(
            (m) => m.RoleWorkspaceComponent,
          ),
        data: { workspace: 'company' },
      },
    ],
  },
  {
    path: 'auth',
    canActivate: [noAuthGuard],
    loadComponent: () =>
      import('./features/auth/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'forgot-password',
    canActivate: [noAuthGuard],
    loadComponent: () =>
      import('./features/auth/forgot-password/forgot-password.component').then(
        (m) => m.ForgotPasswordComponent,
      ),
  },
  {
    path: 'reset-password',
    canActivate: [noAuthGuard],
    loadComponent: () =>
      import('./features/auth/reset-password/reset-password.component').then(
        (m) => m.ResetPasswordComponent,
      ),
  },
  {
    path: 'register',
    canActivate: [noAuthGuard],
    loadComponent: () =>
      import('./features/auth/register/role-selection/role-selection.component').then(
        (m) => m.RoleSelectionComponent,
      ),
  },
  {
    path: 'register/form',
    canActivate: [noAuthGuard],
    loadComponent: () =>
      import('./features/auth/register/register-form/register-form.component').then(
        (m) => m.RegisterFormComponent,
      ),
  },
  {
    path: '',
    component: AppLayoutComponent,
    canActivate: [authGuard, expertGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
      },
      {
        path: 'consultations',
        loadComponent: () =>
          import('./features/consultations/consultations-list/consultations-list.component').then(
            (m) => m.ConsultationsListComponent,
          ),
      },
      {
        path: 'consultations/:id',
        loadComponent: () =>
          import('./features/consultations/consultation-detail/consultation-detail.component').then(
            (m) => m.ConsultationDetailComponent,
          ),
      },
      {
        path: 'calendar',
        loadComponent: () =>
          import('./features/calendar/calendar-page/calendar-page.component').then(
            (m) => m.CalendarPageComponent,
          ),
      },
      {
        path: 'revenue',
        loadComponent: () =>
          import('./features/revenue/revenue-page/revenue-page.component').then(
            (m) => m.RevenuePageComponent,
          ),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/profile/profile-page/profile-page.component').then(
            (m) => m.ProfilePageComponent,
          ),
      },
      {
        path: 'premium',
        loadComponent: () =>
          import('./features/premium/premium-page/premium-page.component').then(
            (m) => m.PremiumPageComponent,
          ),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/settings/settings-page/settings-page.component').then(
            (m) => m.SettingsPageComponent,
          ),
      },
    ],
  },
  {
    path: '**',
    loadComponent: () =>
      import('./shared/components/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
];
