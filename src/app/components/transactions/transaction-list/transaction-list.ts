import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { TransactionService } from '../../../services/transaction.service';
import { AccountService } from '../../../services/account.service';
import { Transaction, TransactionCategory, Account } from '../../../models';

@Component({
  selector: 'app-transaction-list',
  imports: [CommonModule],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.css'
})
export class TransactionList implements OnInit {
  private authService = inject(AuthService);
  private transactionService = inject(TransactionService);
  private accountService = inject(AccountService);

  transactions = signal<Transaction[]>([]);
  accounts = signal<Account[]>([]);
  isLoading = signal(true);
  selectedAccountId = signal<string>('all');

  readonly TransactionCategory = TransactionCategory;

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser?.clientId) {
      this.isLoading.set(false);
      return;
    }

    this.accountService.getAccountsByClientId(currentUser.clientId).subscribe(accounts => {
      this.accounts.set(accounts);
      
      if (accounts.length > 0) {
        // Load all transactions for all accounts
        this.transactionService.getAllTransactions().subscribe(allTransactions => {
          const accountIds = accounts.map(a => a.accountId);
          const filtered = allTransactions.filter(t => 
            accountIds.includes(t.fromAccountId || '') || accountIds.includes(t.toAccountId || '')
          );
          this.transactions.set(filtered);
          this.isLoading.set(false);
        });
      } else {
        this.isLoading.set(false);
      }
    });
  }

  onAccountChange(event: Event) {
    const accountId = (event.target as HTMLSelectElement).value;
    this.selectedAccountId.set(accountId);
    
    if (accountId === 'all') {
      this.loadData();
    } else {
      this.transactionService.getTransactionsByAccountId(accountId).subscribe(transactions => {
        this.transactions.set(transactions);
      });
    }
  }

  getTransactionType(transaction: Transaction): 'incoming' | 'outgoing' | 'neutral' {
    if (transaction.toAccountId && !transaction.fromAccountId) return 'incoming';
    if (transaction.fromAccountId && !transaction.toAccountId) return 'outgoing';
    return 'neutral';
  }

  getTransactionSign(transaction: Transaction): string {
    const type = this.getTransactionType(transaction);
    return type === 'incoming' ? '+' : '-';
  }

  getCategoryIcon(category: TransactionCategory): string {
    switch (category) {
      case TransactionCategory.TRANSFER: return '↔️';
      case TransactionCategory.DEPOSIT: return '💰';
      case TransactionCategory.WITHDRAWAL: return '💸';
      case TransactionCategory.PAYMENT: return '💳';
      case TransactionCategory.REFUND: return '↩️';
      case TransactionCategory.FEE: return '📋';
      case TransactionCategory.INTEREST: return '📈';
      default: return '💵';
    }
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
