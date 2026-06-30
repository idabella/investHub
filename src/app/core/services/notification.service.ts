import { Injectable, signal } from '@angular/core';
import { NOTIFICATIONS } from '../data/mock-data';
import { Notification } from '../models/notification.model';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  readonly notifications = signal<Notification[]>([...NOTIFICATIONS]);

  unreadCount(): number {
    return this.notifications().filter((n) => n.unread).length;
  }

  markAllRead(): void {
    this.notifications.update((items) => items.map((n) => ({ ...n, unread: false })));
  }

  toggleRead(id: string): void {
    this.notifications.update((items) =>
      items.map((n) => (n.id === id ? { ...n, unread: !n.unread } : n)),
    );
  }
}
