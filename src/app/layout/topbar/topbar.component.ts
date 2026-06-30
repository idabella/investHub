import { Component, ViewChild } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { AppIconComponent } from '../../shared/components/app-icon/app-icon.component';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [RouterLink, SidebarComponent, AppIconComponent],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss',
})
export class TopBarComponent {
  @ViewChild(SidebarComponent) sidebar?: SidebarComponent;

  notifOpen = false;
  avatarOpen = false;
  confirmOpen = false;

  constructor(
    readonly notificationService: NotificationService,
    private readonly auth: AuthService,
    private readonly router: Router,
  ) {}

  toggleSidebar(sidebar: SidebarComponent): void {
    sidebar.toggleMobile();
  }

  toggleNotif(): void {
    this.notifOpen = !this.notifOpen;
    this.avatarOpen = false;
  }

  toggleAvatar(): void {
    this.avatarOpen = !this.avatarOpen;
    this.notifOpen = false;
  }

  markAllRead(): void {
    this.notificationService.markAllRead();
  }

  openLogoutConfirm(): void {
    this.avatarOpen = false;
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

  closePanels(): void {
    this.notifOpen = false;
    this.avatarOpen = false;
  }
}
