import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AccountService } from '../../services/account.service';
import { TransactionService } from '../../services/transaction.service';
import { NotificationService } from '../../services/notification.service';
import { AuthService } from '../../services/auth.service';
import { Account, TransferRequest, NotificationType } from '../../models';

@Component({
  selector: 'app-transfer',
  imports: [CommonModule, FormsModule],
  templateUrl: './transfer.html',
  styleUrl: './transfer.css'
})
export class Transfer implements OnInit {
  private accountService = inject(AccountService);
  private transactionService = inject(TransactionService);
  private notificationService = inject(NotificationService);
  private authService = inject(AuthService);
  router = inject(Router);

  accounts = signal<Account[]>([]);
  fromAccountId = signal('');
  toAccountId = signal('');
  amount = signal(0);
  description = signal('');
  isLoading = signal(false);
  errorMessage = signal('');
  successMessage = signal('');

  ngOnInit() {
    this.loadAccounts();
  }

  loadAccounts() {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser?.clientId) return;

    this.accountService.getAccountsByClientId(currentUser.clientId).subscribe(accounts => {
      this.accounts.set(accounts);
    });
  }

  getSelectedFromAccount(): Account | undefined {
    return this.accounts().find(a => a.accountId === this.fromAccountId());
  }

  getSelectedToAccount(): Account | undefined {
    return this.accounts().find(a => a.accountId === this.toAccountId());
  }

  onFromAccountChange(event: Event) {
    this.fromAccountId.set((event.target as HTMLSelectElement).value);
    this.errorMessage.set('');
  }

  onToAccountChange(event: Event) {
    this.toAccountId.set((event.target as HTMLSelectElement).value);
    this.errorMessage.set('');
  }

  onAmountChange(event: Event) {
    const value = parseFloat((event.target as HTMLInputElement).value);
    this.amount.set(isNaN(value) ? 0 : value);
    this.errorMessage.set('');
  }

  onDescriptionChange(event: Event) {
    this.description.set((event.target as HTMLInputElement).value);
  }

  validateTransfer(): string | null {
    if (!this.fromAccountId()) return 'Please select a source account';
    if (!this.toAccountId()) return 'Please select a destination account';
    if (this.fromAccountId() === this.toAccountId()) return 'Cannot transfer to the same account';
    if (this.amount() <= 0) return 'Amount must be greater than zero';

    const fromAccount = this.getSelectedFromAccount();
    if (!fromAccount) return 'Source account not found';

    const maxWithdraw = fromAccount.balance + (fromAccount.overdraftLimit || 0);
    if (this.amount() > maxWithdraw) {
      return `Insufficient funds. Available: ${this.formatCurrency(maxWithdraw)}`;
    }

    if (fromAccount.dailyLimit && this.amount() > fromAccount.dailyLimit) {
      return `Transfer exceeds daily limit of ${this.formatCurrency(fromAccount.dailyLimit)}`;
    }

    return null;
  }

  onSubmit() {
    this.errorMessage.set('');
    this.successMessage.set('');

    const error = this.validateTransfer();
    if (error) {
      this.errorMessage.set(error);
      return;
    }

    this.isLoading.set(true);

    const request: TransferRequest = {
      fromAccountId: this.fromAccountId(),
      toAccountId: this.toAccountId(),
      amount: this.amount(),
      description: this.description() || 'Money transfer'
    };

    this.transactionService.transfer(request).subscribe({
      next: (transaction) => {
        // Update account balances
        const fromAccount = this.getSelectedFromAccount();
        const toAccount = this.getSelectedToAccount();

        if (fromAccount) {
          fromAccount.balance -= this.amount();
        }
        if (toAccount) {
          toAccount.balance += this.amount();
        }

        // Create notification
        const currentUser = this.authService.getCurrentUser();
        if (currentUser?.clientId) {
          this.notificationService.createNotification({
            clientId: currentUser.clientId,
            type: NotificationType.TRANSACTION,
            title: 'Transfer Completed',
            message: `Successfully transferred ${this.formatCurrency(this.amount())} ${request.description ? 'for ' + request.description : ''}`
          }).subscribe();
        }

        this.isLoading.set(false);
        this.successMessage.set(
          `Successfully transferred ${this.formatCurrency(this.amount())}!`
        );

        // Reset form
        this.fromAccountId.set('');
        this.toAccountId.set('');
        this.amount.set(0);
        this.description.set('');

        // Redirect to transactions after 2 seconds
        setTimeout(() => {
          this.router.navigate(['/transactions']);
        }, 2000);
      },
      error: (error) => {
        this.isLoading.set(false);
        this.errorMessage.set('Transfer failed. Please try again.');
      }
    });
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }
}
