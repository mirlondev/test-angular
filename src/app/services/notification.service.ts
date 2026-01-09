import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Notification, NotificationType } from '../models';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private readonly STORAGE_KEY = 'notifications';
  
  // Signal for real-time notification updates
  notificationsSignal = signal<Notification[]>([]);
  unreadCount = signal(0);

  // Mock notifications data
  private mockNotifications: Notification[] = [
    {
      notificationId: 'notif-1',
      clientId: 'client-1',
      type: NotificationType.TRANSACTION,
      title: 'Transaction Completed',
      message: 'Your payment of $145.50 has been processed successfully.',
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 min ago
      isRead: false
    },
    {
      notificationId: 'notif-2',
      clientId: 'client-1',
      type: NotificationType.LOW_BALANCE,
      title: 'Low Balance Alert',
      message: 'Your checking account balance is below $1,000.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
      isRead: false
    },
    {
      notificationId: 'notif-3',
      clientId: 'client-1',
      type: NotificationType.SECURITY_ALERT,
      title: 'Security Alert',
      message: 'New login detected from a new device.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
      isRead: true
    },
    {
      notificationId: 'notif-4',
      clientId: 'client-1',
      type: NotificationType.ACCOUNT_UPDATE,
      title: 'Account Update',
      message: 'Your savings account interest rate has been updated to 2.5%.',
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
      isRead: true
    }
  ];

  constructor() {
    this.loadNotifications();
  }

  private loadNotifications(): void {
    // Load from localStorage or use mock data
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      this.mockNotifications = JSON.parse(stored);
    }
    this.notificationsSignal.set(this.mockNotifications);
    this.updateUnreadCount();
  }

  private saveNotifications(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.mockNotifications));
    this.notificationsSignal.set([...this.mockNotifications]);
    this.updateUnreadCount();
  }

  private updateUnreadCount(): void {
    const unread = this.mockNotifications.filter(n => !n.isRead).length;
    this.unreadCount.set(unread);
  }

  getAllNotifications(clientId: string): Observable<Notification[]> {
    const filtered = this.mockNotifications.filter(n => n.clientId === clientId);
    return of(filtered.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())).pipe(delay(200));
  }

  getUnreadNotifications(clientId: string): Observable<Notification[]> {
    const filtered = this.mockNotifications.filter(
      n => n.clientId === clientId && !n.isRead
    );
    return of(filtered.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())).pipe(delay(200));
  }

  markAsRead(notificationId: string): Observable<void> {
    const notification = this.mockNotifications.find(n => n.notificationId === notificationId);
    if (notification) {
      notification.isRead = true;
      this.saveNotifications();
    }
    return of(undefined).pipe(delay(200));
  }

  markAllAsRead(clientId: string): Observable<void> {
    this.mockNotifications
      .filter(n => n.clientId === clientId && !n.isRead)
      .forEach(n => n.isRead = true);
    this.saveNotifications();
    return of(undefined).pipe(delay(200));
  }

  deleteNotification(notificationId: string): Observable<void> {
    const index = this.mockNotifications.findIndex(n => n.notificationId === notificationId);
    if (index !== -1) {
      this.mockNotifications.splice(index, 1);
      this.saveNotifications();
    }
    return of(undefined).pipe(delay(200));
  }

  // Create a new notification (for demo purposes)
  createNotification(notification: Partial<Notification>): Observable<Notification> {
    const newNotification: Notification = {
      notificationId: 'notif-' + Date.now(),
      clientId: notification.clientId || '',
      type: notification.type || NotificationType.SYSTEM,
      title: notification.title || '',
      message: notification.message || '',
      timestamp: new Date(),
      isRead: false
    };
    this.mockNotifications.unshift(newNotification);
    this.saveNotifications();
    return of(newNotification).pipe(delay(200));
  }

  getNotificationIcon(type: NotificationType): string {
    switch (type) {
      case NotificationType.TRANSACTION: return '💳';
      case NotificationType.PAYMENT_DUE: return '⏰';
      case NotificationType.LOW_BALANCE: return '⚠️';
      case NotificationType.SECURITY_ALERT: return '🔒';
      case NotificationType.ACCOUNT_UPDATE: return 'ℹ️';
      case NotificationType.LOAN_APPROVED: return '✅';
      case NotificationType.LOAN_DENIED: return '❌';
      default: return '📢';
    }
  }
}
