import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NOTIFICATIONS } from '../data/mock-data';
import { Notification } from '../models/notification.model';
import { AuthService } from './auth.service';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);

  readonly notifications = signal<Notification[]>([...NOTIFICATIONS]);

  constructor() {
    this.refresh();
  }

  refresh(): void {
    if (!this.auth.isAuthenticated()) {
      return;
    }
    this.http
      .get<Notification[]>(`${environment.apiUrl}/notifications`, {
        headers: this.auth.authHeaders(),
      })
      .subscribe({
        next: (items) => {
          if (Array.isArray(items)) {
            this.notifications.set(items);
          }
        },
        error: () => {},
      });
  }

  unreadCount(): number {
    return this.notifications().filter((n) => n.unread).length;
  }

  markAllRead(): void {
    this.notifications.update((items) => items.map((n) => ({ ...n, unread: false })));

    if (this.auth.isAuthenticated()) {
      this.http
        .post(`${environment.apiUrl}/notifications/read-all`, {}, {
          headers: this.auth.authHeaders(),
        })
        .subscribe();
    }
  }

  markAsRead(id: string): void {
    this.notifications.update((items) =>
      items.map((n) => (n.id === id ? { ...n, unread: false } : n)),
    );

    if (this.auth.isAuthenticated()) {
      this.http
        .post(`${environment.apiUrl}/notifications/${id}/read`, {}, {
          headers: this.auth.authHeaders(),
        })
        .subscribe();
    }
  }
}
