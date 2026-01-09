import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccountService } from '../../../services/account.service';
import { AuthService } from '../../../services/auth.service';
import { Account, AccountType } from '../../../models';

@Component({
  selector: 'app-account-list',
  imports: [CommonModule],
  templateUrl: './account-list.html',
  styleUrl: './account-list.css'
})
export class AccountList implements OnInit {
  private accountService = inject(AccountService);
  private authService = inject(AuthService);

  accounts = signal<Account[]>([]);
  isLoading = signal(true);
  totalBalance = signal(0);

  readonly AccountType = AccountType;

  ngOnInit() {
    this.loadAccounts();
  }

  loadAccounts() {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser?.clientId) {
      this.isLoading.set(false);
      return;
    }

    this.accountService.getAccountsByClientId(currentUser.clientId).subscribe(accounts => {
      this.accounts.set(accounts);
      const total = accounts.reduce((sum, acc) => sum + acc.balance, 0);
      this.totalBalance.set(total);
      this.isLoading.set(false);
    });
  }

  getAccountTypeIcon(type: AccountType): string {
    switch (type) {
      case AccountType.CHECKING: return '💳';
      case AccountType.SAVINGS: return '🏦';
      case AccountType.CREDIT: return '💴';
      case AccountType.INVESTMENT: return '📈';
      case AccountType.BUSINESS: return '💼';
      default: return '💰';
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
      year: 'numeric'
    });
  }
}
