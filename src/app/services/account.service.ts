import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Account, AccountType, AccountStatus } from '../models';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private http = inject(HttpClient);
  private readonly API_URL = '/api/accounts';

  // Mock data
  private mockAccounts: Account[] = [
    {
      accountId: 'acc-1',
      accountNumber: '1234567890',
      clientId: 'client-1',
      accountType: AccountType.CHECKING,
      balance: 5420.50,
      currency: 'USD',
      interestRate: 0.01,
      openedDate: new Date('2020-01-15'),
      status: AccountStatus.ACTIVE,
      overdraftLimit: 500,
      dailyLimit: 1000
    },
    {
      accountId: 'acc-2',
      accountNumber: '1234567891',
      clientId: 'client-1',
      accountType: AccountType.SAVINGS,
      balance: 15340.75,
      currency: 'USD',
      interestRate: 0.025,
      openedDate: new Date('2020-01-15'),
      status: AccountStatus.ACTIVE,
      dailyLimit: 5000
    },
    {
      accountId: 'acc-3',
      accountNumber: '1234567892',
      clientId: 'client-2',
      accountType: AccountType.CHECKING,
      balance: 3250.00,
      currency: 'USD',
      interestRate: 0.01,
      openedDate: new Date('2021-05-20'),
      status: AccountStatus.ACTIVE,
      overdraftLimit: 300,
      dailyLimit: 800
    }
  ];

  getAllAccounts(): Observable<Account[]> {
    // return this.http.get<Account[]>(this.API_URL);
    return of(this.mockAccounts).pipe(delay(300));
  }

  getAccountById(accountId: string): Observable<Account | undefined> {
    // return this.http.get<Account>(`${this.API_URL}/${accountId}`);
    return of(this.mockAccounts.find(a => a.accountId === accountId)).pipe(delay(300));
  }

  getAccountsByClientId(clientId: string): Observable<Account[]> {
    // return this.http.get<Account[]>(`${this.API_URL}/client/${clientId}`);
    return of(this.mockAccounts.filter(a => a.clientId === clientId)).pipe(delay(300));
  }

  createAccount(account: Partial<Account>): Observable<Account> {
    // return this.http.post<Account>(this.API_URL, account);
    const newAccount: Account = {
      accountId: 'acc-' + Date.now(),
      accountNumber: this.generateAccountNumber(),
      clientId: account.clientId || '',
      accountType: account.accountType || AccountType.CHECKING,
      balance: account.balance || 0,
      currency: account.currency || 'USD',
      interestRate: account.interestRate || 0,
      openedDate: new Date(),
      status: AccountStatus.ACTIVE,
      overdraftLimit: account.overdraftLimit,
      dailyLimit: account.dailyLimit
    };
    this.mockAccounts.push(newAccount);
    return of(newAccount).pipe(delay(300));
  }

  updateAccount(accountId: string, account: Partial<Account>): Observable<Account> {
    // return this.http.put<Account>(`${this.API_URL}/${accountId}`, account);
    const index = this.mockAccounts.findIndex(a => a.accountId === accountId);
    if (index !== -1) {
      this.mockAccounts[index] = { ...this.mockAccounts[index], ...account };
      return of(this.mockAccounts[index]).pipe(delay(300));
    }
    throw new Error('Account not found');
  }

  deleteAccount(accountId: string): Observable<void> {
    // return this.http.delete<void>(`${this.API_URL}/${accountId}`);
    const index = this.mockAccounts.findIndex(a => a.accountId === accountId);
    if (index !== -1) {
      this.mockAccounts.splice(index, 1);
    }
    return of(undefined).pipe(delay(300));
  }

  deposit(accountId: string, amount: number): Observable<Account> {
    // return this.http.post<Account>(`${this.API_URL}/${accountId}/deposit`, { amount });
    const account = this.mockAccounts.find(a => a.accountId === accountId);
    if (account && amount > 0) {
      account.balance += amount;
      return of(account).pipe(delay(300));
    }
    throw new Error('Invalid deposit');
  }

  withdraw(accountId: string, amount: number): Observable<Account> {
    // return this.http.post<Account>(`${this.API_URL}/${accountId}/withdraw`, { amount });
    const account = this.mockAccounts.find(a => a.accountId === accountId);
    if (account && amount > 0) {
      const maxWithdraw = account.balance + (account.overdraftLimit || 0);
      if (amount <= maxWithdraw) {
        account.balance -= amount;
        return of(account).pipe(delay(300));
      }
      throw new Error('Insufficient funds');
    }
    throw new Error('Invalid withdrawal');
  }

  calculateInterest(account: Account): number {
    return account.balance * account.interestRate;
  }

  getTotalBalance(clientId: string): Observable<number> {
    return of(
      this.mockAccounts
        .filter(a => a.clientId === clientId)
        .reduce((sum, a) => sum + a.balance, 0)
    ).pipe(delay(300));
  }

  private generateAccountNumber(): string {
    return Math.floor(1000000000 + Math.random() * 9000000000).toString();
  }
}
