import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { I18nService } from '../../core/services/i18n.service';
import { AppIconName } from '../../core/icons/app-icons';
import { AppIconComponent } from '../../shared/components/app-icon/app-icon.component';

const SIDEBAR_COLLAPSED_KEY = 'investhub-sidebar-collapsed';

interface NavItem {
  key: string;
  label: string;
  route: string;
  icon: AppIconName;
  premium?: boolean;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, AppIconComponent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly i18n = inject(I18nService);

  readonly collapsed = signal(false);
  readonly mobileOpen = signal(false);
  confirmOpen = false;

  readonly navItems = computed<NavItem[]>(() => {
    const t = (k: string) => this.i18n.t(k);
    return [
      { key: 'sidebar.dashboard', label: t('sidebar.dashboard'), route: '/dashboard', icon: 'layout-dashboard' },
      { key: 'sidebar.consultations', label: t('sidebar.consultations'), route: '/consultations', icon: 'messages-square' },
      { key: 'sidebar.calendar', label: t('sidebar.calendar'), route: '/calendar', icon: 'calendar-days' },
      { key: 'sidebar.revenue', label: t('sidebar.revenue'), route: '/revenue', icon: 'wallet' },
      { key: 'sidebar.profile', label: t('sidebar.profile'), route: '/profile', icon: 'user-round' },
      { key: 'sidebar.premium', label: t('sidebar.premium'), route: '/premium', icon: 'crown', premium: true },
      { key: 'sidebar.settings', label: t('sidebar.settings'), route: '/settings', icon: 'settings' },
    ];
  });

  t(key: string): string {
    return this.i18n.t(key);
  }




  ngOnInit(): void {

    try {

      const stored = localStorage.getItem(SIDEBAR_COLLAPSED_KEY);

      if (stored === 'true') {

        this.collapsed.set(true);

      }

    } catch {

      // localStorage unavailable (SSR / privacy mode)

    }

    this.syncCurrentWidth();

  }



  toggleCollapsed(): void {

    this.collapsed.update((v) => !v);

    this.persistCollapsed();

    this.syncCurrentWidth();

  }



  setCollapsed(value: boolean): void {

    this.collapsed.set(value);

    this.persistCollapsed();

    this.syncCurrentWidth();

  }



  toggleMobile(): void {

    this.mobileOpen.update((v) => !v);

  }



  closeMobile(): void {

    this.mobileOpen.set(false);

  }



  openLogoutConfirm(): void {

    this.confirmOpen = true;

  }



  cancelLogout(): void {

    this.confirmOpen = false;

  }



  confirmLogout(): void {

    this.confirmOpen = false;

    this.auth.logout();

    this.router.navigate(['/auth']);

  }



  private persistCollapsed(): void {

    try {

      localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(this.collapsed()));

    } catch {

      // ignore

    }

  }



  private syncCurrentWidth(): void {

    document.documentElement.style.setProperty(

      '--sidebar-current-width',

      this.collapsed() ? 'var(--sidebar-width-collapsed)' : 'var(--sidebar-width)',

    );

  }

}

