import { Component, ElementRef, HostListener, ViewChild, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';
import { I18nService, Lang } from '../../core/services/i18n.service';
import { Notification } from '../../core/models/notification.model';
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
  @ViewChild('notifWrap') notifWrap?: ElementRef<HTMLElement>;
  @ViewChild('avatarWrap') avatarWrap?: ElementRef<HTMLElement>;

  notifOpen = false;
  avatarOpen = false;
  confirmOpen = false;

  readonly i18n = inject(I18nService);

  constructor(
    readonly notificationService: NotificationService,
    private readonly auth: AuthService,
    private readonly router: Router,
  ) {}

  t(key: string): string {
    return this.i18n.t(key);
  }

  setLang(l: Lang): void {
    this.i18n.setLang(l);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as Node;

    if (this.notifOpen && this.notifWrap && !this.notifWrap.nativeElement.contains(target)) {
      this.notifOpen = false;
    }

    if (this.avatarOpen && this.avatarWrap && !this.avatarWrap.nativeElement.contains(target)) {
      this.avatarOpen = false;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closePanels();
  }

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

  openNotification(n: Notification): void {
    this.notificationService.markAsRead(n.id);
    this.notifOpen = false;
    this.router.navigateByUrl(n.link);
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
