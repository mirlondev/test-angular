import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../services/notification.service';
import { AuthService } from '../../services/auth.service';
import { Notification, NotificationType } from '../../models';

@Component({
  selector: 'app-notifications',
  imports: [CommonModule],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css'
})
export class Notifications implements OnInit {
  private notificationService = inject(NotificationService);
  private authService = inject(AuthService);

  notifications = signal<Notification[]>([]);
  isLoading = signal(true);
  filter = signal<'all' | 'unread'>('all');

  readonly NotificationType = NotificationType;

  ngOnInit() {
    this.loadNotifications();
  }

  loadNotifications() {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser?.clientId) {
      this.isLoading.set(false);
      return;
    }

    const observable = this.filter() === 'unread'
      ? this.notificationService.getUnreadNotifications(currentUser.clientId)
      : this.notificationService.getAllNotifications(currentUser.clientId);

    observable.subscribe(notifications => {
      this.notifications.set(notifications);
      this.isLoading.set(false);
    });
  }

  setFilter(filter: 'all' | 'unread') {
    this.filter.set(filter);
    this.isLoading.set(true);
    this.loadNotifications();
  }

  markAsRead(notificationId: string) {
    this.notificationService.markAsRead(notificationId).subscribe(() => {
      const notification = this.notifications().find(n => n.notificationId === notificationId);
      if (notification) {
        notification.isRead = true;
        this.notifications.set([...this.notifications()]);
      }
    });
  }

  markAllAsRead() {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser?.clientId) return;

    this.notificationService.markAllAsRead(currentUser.clientId).subscribe(() => {
      this.notifications().forEach(n => n.isRead = true);
      this.notifications.set([...this.notifications()]);
    });
  }

  deleteNotification(notificationId: string) {
    this.notificationService.deleteNotification(notificationId).subscribe(() => {
      this.notifications.set(this.notifications().filter(n => n.notificationId !== notificationId));
    });
  }

  getIcon(type: NotificationType): string {
    return this.notificationService.getNotificationIcon(type);
  }

  formatDate(date: Date): string {
    const now = new Date();
    const notifDate = new Date(date);
    const diffMs = now.getTime() - notifDate.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;

    return notifDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
}
