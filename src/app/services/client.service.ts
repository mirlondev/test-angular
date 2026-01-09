import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Client, ClientStatus, Address, EmploymentInfo } from '../models';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  private http = inject(HttpClient);
  private readonly API_URL = '/api/clients';

  // Mock data
  private mockClients: Client[] = [
    {
      clientId: 'client-1',
      firstName: 'John',
      lastName: 'Doe',
      dateOfBirth: new Date('1985-06-15'),
      ssn: '***-**-1234',
      email: 'john.doe@email.com',
      phone: '(555) 123-4567',
      address: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      },
      employmentInfo: {
        employer: 'Tech Corp',
        jobTitle: 'Software Engineer',
        annualIncome: 95000,
        yearsEmployed: 5
      },
      createdAt: new Date('2020-01-15'),
      status: ClientStatus.ACTIVE
    },
    {
      clientId: 'client-2',
      firstName: 'Jane',
      lastName: 'Smith',
      dateOfBirth: new Date('1990-03-22'),
      ssn: '***-**-5678',
      email: 'jane.smith@email.com',
      phone: '(555) 987-6543',
      address: {
        street: '456 Oak Ave',
        city: 'Los Angeles',
        state: 'CA',
        zipCode: '90001',
        country: 'USA'
      },
      employmentInfo: {
        employer: 'Business Inc',
        jobTitle: 'Marketing Manager',
        annualIncome: 85000,
        yearsEmployed: 3
      },
      createdAt: new Date('2021-05-20'),
      status: ClientStatus.ACTIVE
    }
  ];

  getAllClients(): Observable<Client[]> {
    // return this.http.get<Client[]>(this.API_URL);
    return of(this.mockClients).pipe(delay(300));
  }

  getClientById(clientId: string): Observable<Client | undefined> {
    // return this.http.get<Client>(`${this.API_URL}/${clientId}`);
    return of(this.mockClients.find(c => c.clientId === clientId)).pipe(delay(300));
  }

  createClient(client: Partial<Client>): Observable<Client> {
    // return this.http.post<Client>(this.API_URL, client);
    const newClient: Client = {
      clientId: 'client-' + Date.now(),
      firstName: client.firstName || '',
      lastName: client.lastName || '',
      dateOfBirth: client.dateOfBirth || new Date(),
      ssn: client.ssn || '',
      email: client.email || '',
      phone: client.phone || '',
      address: client.address || {} as Address,
      employmentInfo: client.employmentInfo,
      createdAt: new Date(),
      status: ClientStatus.ACTIVE
    };
    this.mockClients.push(newClient);
    return of(newClient).pipe(delay(300));
  }

  updateClient(clientId: string, client: Partial<Client>): Observable<Client> {
    // return this.http.put<Client>(`${this.API_URL}/${clientId}`, client);
    const index = this.mockClients.findIndex(c => c.clientId === clientId);
    if (index !== -1) {
      this.mockClients[index] = { ...this.mockClients[index], ...client };
      return of(this.mockClients[index]).pipe(delay(300));
    }
    throw new Error('Client not found');
  }

  deleteClient(clientId: string): Observable<void> {
    // return this.http.delete<void>(`${this.API_URL}/${clientId}`);
    const index = this.mockClients.findIndex(c => c.clientId === clientId);
    if (index !== -1) {
      this.mockClients.splice(index, 1);
    }
    return of(undefined).pipe(delay(300));
  }

  searchClients(query: string): Observable<Client[]> {
    // return this.http.get<Client[]>(`${this.API_URL}/search?q=${query}`);
    const filtered = this.mockClients.filter(c => 
      c.firstName.toLowerCase().includes(query.toLowerCase()) ||
      c.lastName.toLowerCase().includes(query.toLowerCase()) ||
      c.email.toLowerCase().includes(query.toLowerCase())
    );
    return of(filtered).pipe(delay(300));
  }

  getFullName(client: Client): string {
    return `${client.firstName} ${client.lastName}`;
  }

  getAge(client: Client): number {
    const today = new Date();
    const birthDate = new Date(client.dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }
}
