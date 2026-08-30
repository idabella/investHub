export type NotificationKind = 'consultation' | 'payment' | 'meeting' | 'system' | 'product';

export interface Notification {
  id: string;
  kind: NotificationKind;
  title: string;
  body: string;
  at: string;
  unread: boolean;
  /** In-app route when the notification is opened. */
  link: string;
}
