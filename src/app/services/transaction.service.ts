import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { 
  Transaction, 
  TransactionStatus, 
  TransactionCategory,
  TransferRequest
} from '../models';
import { AccountService } from './account.service';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private http = inject(HttpClient);
  private accountService = inject(AccountService);
  private readonly API_URL = '/api/transactions';

  // Mock data
  private mockTransactions: Transaction[] = [
    {
      transactionId: 'txn-1',
      fromAccountId: 'acc-1',
      toAccountId: 'acc-2',
      amount: 500,
      currency: 'USD',
      description: 'Savings transfer',
      category: TransactionCategory.TRANSFER,
      status: TransactionStatus.COMPLETED,
      timestamp: new Date('2026-01-08T10:30:00'),
      referenceNumber: 'REF-001'
    },
    {
      transactionId: 'txn-2',
      toAccountId: 'acc-1',
      amount: 2500,
      currency: 'USD',
      description: 'Paycheck deposit',
      category: TransactionCategory.DEPOSIT,
      status: TransactionStatus.COMPLETED,
      timestamp: new Date('2026-01-05T09:00:00'),
      referenceNumber: 'REF-002'
    },
    {
      transactionId: 'txn-3',
      fromAccountId: 'acc-1',
      amount: 145.50,
      currency: 'USD',
      description: 'Grocery shopping',
      category: TransactionCategory.PAYMENT,
      status: TransactionStatus.COMPLETED,
      timestamp: new Date('2026-01-07T14:22:00'),
      referenceNumber: 'REF-003'
    },
    {
      transactionId: 'txn-4',
      fromAccountId: 'acc-3',
      amount: 80.00,
      currency: 'USD',
      description: 'Restaurant bill',
      category: TransactionCategory.PAYMENT,
      status: TransactionStatus.COMPLETED,
      timestamp: new Date('2026-01-06T19:45:00'),
      referenceNumber: 'REF-004'
    }
  ];

  getAllTransactions(): Observable<Transaction[]> {
    // return this.http.get<Transaction[]>(this.API_URL);
    return of(this.mockTransactions).pipe(delay(300));
  }

  getTransactionById(transactionId: string): Observable<Transaction | undefined> {
    // return this.http.get<Transaction>(`${this.API_URL}/${transactionId}`);
    return of(this.mockTransactions.find(t => t.transactionId === transactionId)).pipe(delay(300));
  }

  getTransactionsByAccountId(accountId: string): Observable<Transaction[]> {
    // return this.http.get<Transaction[]>(`${this.API_URL}/account/${accountId}`);
    const filtered = this.mockTransactions.filter(
      t => t.fromAccountId === accountId || t.toAccountId === accountId
    );
    return of(filtered.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())).pipe(delay(300));
  }

  getRecentTransactions(accountId: string, limit: number = 10): Observable<Transaction[]> {
    return this.getTransactionsByAccountId(accountId).pipe(
      delay(300)
    );
  }

  createTransaction(transaction: Partial<Transaction>): Observable<Transaction> {
    // return this.http.post<Transaction>(this.API_URL, transaction);
    const newTransaction: Transaction = {
      transactionId: 'txn-' + Date.now(),
      fromAccountId: transaction.fromAccountId,
      toAccountId: transaction.toAccountId,
      amount: transaction.amount || 0,
      currency: transaction.currency || 'USD',
      description: transaction.description || '',
      category: transaction.category || TransactionCategory.TRANSFER,
      status: TransactionStatus.COMPLETED,
      timestamp: new Date(),
      referenceNumber: this.generateReferenceNumber()
    };
    this.mockTransactions.push(newTransaction);
    return of(newTransaction).pipe(delay(300));
  }

  transfer(request: TransferRequest): Observable<Transaction> {
    // return this.http.post<Transaction>(`${this.API_URL}/transfer`, request);
    
    // Validate transfer
    if (request.amount <= 0) {
      throw new Error('Invalid transfer amount');
    }

    // Create transaction
    const transaction: Transaction = {
      transactionId: 'txn-' + Date.now(),
      fromAccountId: request.fromAccountId,
      toAccountId: request.toAccountId,
      amount: request.amount,
      currency: 'USD',
      description: request.description || 'Money transfer',
      category: TransactionCategory.TRANSFER,
      status: TransactionStatus.COMPLETED,
      timestamp: new Date(),
      referenceNumber: this.generateReferenceNumber()
    };

    this.mockTransactions.push(transaction);
    return of(transaction).pipe(delay(500));
  }

  filterTransactions(
    accountId: string,
    filters: {
      category?: TransactionCategory;
      status?: TransactionStatus;
      startDate?: Date;
      endDate?: Date;
    }
  ): Observable<Transaction[]> {
    let filtered = this.mockTransactions.filter(
      t => t.fromAccountId === accountId || t.toAccountId === accountId
    );

    if (filters.category) {
      filtered = filtered.filter(t => t.category === filters.category);
    }

    if (filters.status) {
      filtered = filtered.filter(t => t.status === filters.status);
    }

    if (filters.startDate) {
      filtered = filtered.filter(t => t.timestamp >= filters.startDate!);
    }

    if (filters.endDate) {
      filtered = filtered.filter(t => t.timestamp <= filters.endDate!);
    }

    return of(filtered.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())).pipe(delay(300));
  }

  private generateReferenceNumber(): string {
    return 'REF-' + Date.now().toString().slice(-8);
  }

  isValid(transaction: Transaction): boolean {
    return transaction.amount > 0 && 
           (!!transaction.fromAccountId || !!transaction.toAccountId);
  }
}
