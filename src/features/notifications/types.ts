export type NotificationType = 'success' | 'error' | 'info' | 'warning';
export type NotificationPosition = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title?: string;      // নতুন: অপশনাল টাইটেল
  message: string;
  duration?: number;
  position?: NotificationPosition; // নতুন: পজিশনিং
}

export interface NotificationState {
  notifications: AppNotification[];
}