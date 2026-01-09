import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ClientService } from '../../services/client.service';
import { AccountService } from '../../services/account.service';
import { TransactionService } from '../../services/transaction.service';
import { Client, Account, Transaction, AccountType } from '../../models';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  private authService = inject(AuthService);
  private clientService = inject(ClientService);
  private accountService = inject(AccountService);
  private transactionService = inject(TransactionService);

  client = signal<Client | null>(null);
  accounts = signal<Account[]>([]);
  recentTransactions = signal<Transaction[]>([]);
  totalBalance = signal(0);
  isLoading = signal(true);

  readonly AccountType = AccountType;

  ngOnInit() {
    this.loadDashboardData();
  }

  private loadDashboardData() {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser?.clientId) {
      this.isLoading.set(false);
      return;
    }

    // Load client data
    this.clientService.getClientById(currentUser.clientId).subscribe(client => {
      if (client) {
        this.client.set(client);
      }
    });

    // Load accounts
    this.accountService.getAccountsByClientId(currentUser.clientId).subscribe(accounts => {
      this.accounts.set(accounts);
      const total = accounts.reduce((sum, acc) => sum + acc.balance, 0);
      this.totalBalance.set(total);
      this.isLoading.set(false);

      // Load recent transactions from first account
      if (accounts.length > 0) {
        this.transactionService.getRecentTransactions(accounts[0].accountId, 5).subscribe(
          transactions => this.recentTransactions.set(transactions)
        );
      }
    });
  }

  getAccountTypeIcon(type: AccountType): string {
    switch (type) {
      case AccountType.CHECKING: return '💳';
      case AccountType.SAVINGS: return '🏦';
      case AccountType.CREDIT: return '💴';
      case AccountType.INVESTMENT: return '📈';
      default: return '💰';
    }
  }

  getTransactionSign(transaction: Transaction, accountId: string): string {
    if (transaction.toAccountId === accountId && transaction.fromAccountId) {
      return '+';
    }
    return '-';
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
      year: 'numeric'
    });
  }

  logout() {
    this.authService.logout();
  }
}
