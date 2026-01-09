import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ClientService } from '../../services/client.service';
import { Client } from '../../models';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {
  private authService = inject(AuthService);
  private clientService = inject(ClientService);

  client = signal<Client | null>(null);
  isLoading = signal(true);
  isEditing = signal(false);
  successMessage = signal('');

  ngOnInit() {
    this.loadProfile();
  }

  loadProfile() {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser?.clientId) {
      this.isLoading.set(false);
      return;
    }

    this.clientService.getClientById(currentUser.clientId).subscribe(client => {
      if (client) {
        this.client.set(client);
      }
      this.isLoading.set(false);
    });
  }

  toggleEdit() {
    this.isEditing.set(!this.isEditing());
    this.successMessage.set('');
  }

  saveProfile() {
    const client = this.client();
    if (!client) return;

    this.clientService.updateClient(client.clientId, client).subscribe(() => {
      this.isEditing.set(false);
      this.successMessage.set('Profile updated successfully!');
      setTimeout(() => this.successMessage.set(''), 3000);
    });
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  getAge(): number {
    if (!this.client()) return 0;
    return this.clientService.getAge(this.client()!);
  }

  logout() {
    this.authService.logout();
  }
}
