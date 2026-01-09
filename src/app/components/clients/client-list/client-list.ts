import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClientService } from '../../../services/client.service';
import { Client } from '../../../models';

@Component({
  selector: 'app-client-list',
  imports: [CommonModule],
  templateUrl: './client-list.html',
  styleUrl: './client-list.css'
})
export class ClientList implements OnInit {
  private clientService = inject(ClientService);

  clients = signal<Client[]>([]);
  isLoading = signal(true);
  searchQuery = signal('');

  ngOnInit() {
    this.loadClients();
  }

  loadClients() {
    this.clientService.getAllClients().subscribe(clients => {
      this.clients.set(clients);
      this.isLoading.set(false);
    });
  }

  onSearch(event: Event) {
    const query = (event.target as HTMLInputElement).value;
    this.searchQuery.set(query);
    
    if (query.trim()) {
      this.clientService.searchClients(query).subscribe(clients => {
        this.clients.set(clients);
      });
    } else {
      this.loadClients();
    }
  }

  getFullName(client: Client): string {
    return this.clientService.getFullName(client);
  }

  getAge(client: Client): number {
    return this.clientService.getAge(client);
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }
}
