import { Component, inject, signal,computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private authService = inject(AuthService);
  private notificationService = inject(NotificationService);
  private router = inject(Router);

  currentUser = this.authService.currentUser$;
  isAuthenticated = signal(false);
  unreadCount = this.notificationService.unreadCount;

  constructor() {
    this.authService.currentUser$.subscribe(user => {
      this.isAuthenticated.set(!!user);
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
