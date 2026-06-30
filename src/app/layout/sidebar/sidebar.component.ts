import { Component, OnInit, signal } from '@angular/core';

import { Router, RouterLink, RouterLinkActive } from '@angular/router';

import { AuthService } from '../../core/services/auth.service';

import { AppIconName } from '../../core/icons/app-icons';

import { AppIconComponent } from '../../shared/components/app-icon/app-icon.component';



const SIDEBAR_COLLAPSED_KEY = 'investhub-sidebar-collapsed';



interface NavItem {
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

  readonly collapsed = signal(false);

  readonly mobileOpen = signal(false);

  confirmOpen = false;



  readonly navItems: NavItem[] = [

    { label: 'Tableau de bord', route: '/dashboard', icon: 'layout-dashboard' },

    { label: 'Consultations', route: '/consultations', icon: 'messages-square' },

    { label: 'Calendrier', route: '/calendar', icon: 'calendar-days' },

    { label: 'Revenus', route: '/revenue', icon: 'wallet' },

    { label: 'Mon profil', route: '/profile', icon: 'user-round' },

    { label: 'Services Premium', route: '/premium', icon: 'crown', premium: true },

    { label: 'Paramètres', route: '/settings', icon: 'settings' },

  ];



  constructor(

    private readonly auth: AuthService,

    private readonly router: Router,

  ) {}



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

