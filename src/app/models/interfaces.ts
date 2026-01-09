import {
  ClientStatus,
  AccountType,
  AccountStatus,
  TransactionStatus,
  TransactionCategory,
  PaymentFrequency,
  PaymentStatus,
  CardType,
  LoanType,
  InvestmentType,
  UserRole,
  NotificationType,
  Position,
  Department
} from './enums';

// Supporting interfaces
export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  fax?: string;
  website?: string;
}

export interface EmploymentInfo {
  employer: string;
  jobTitle: string;
  annualIncome: number;
  yearsEmployed: number;
}

// Main entity interfaces
export interface Bank {
  bankId: string;
  name: string;
  branchCode: string;
  address: Address;
  contactInfo: ContactInfo;
}

export interface Client {
  clientId: string;
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  ssn: string;
  email: string;
  phone: string;
  address: Address;
  employmentInfo?: EmploymentInfo;
  createdAt: Date;
  status: ClientStatus;
}

export interface Account {
  accountId: string;
  accountNumber: string;
  clientId: string;
  accountType: AccountType;
  balance: number;
  currency: string;
  interestRate: number;
  openedDate: Date;
  status: AccountStatus;
  overdraftLimit?: number;
  dailyLimit?: number;
}

export interface Transaction {
  transactionId: string;
  fromAccountId?: string;
  toAccountId?: string;
  amount: number;
  currency: string;
  description: string;
  category: TransactionCategory;
  status: TransactionStatus;
  timestamp: Date;
  referenceNumber: string;
}

export interface BillPayment {
  paymentId: string;
  clientId: string;
  accountId: string;
  payee: string;
  amount: number;
  dueDate: Date;
  frequency: PaymentFrequency;
  status: PaymentStatus;
}

export interface CreditCard {
  cardId: string;
  clientId: string;
  accountId: string;
  cardNumber: string;
  expiryDate: Date;
  cvv: string;
  cardType: CardType;
  creditLimit: number;
  availableCredit: number;
  billingCycleDay: number;
}

export interface Loan {
  loanId: string;
  clientId: string;
  principal: number;
  interestRate: number;
  termMonths: number;
  startDate: Date;
  endDate: Date;
  monthlyPayment: number;
  remainingBalance: number;
  loanType: LoanType;
}

export interface Investment {
  investmentId: string;
  clientId: string;
  type: InvestmentType;
  amount: number;
  purchaseDate: Date;
  currentValue: number;
  returns: number;
}

export interface User {
  userId: string;
  clientId?: string;
  username: string;
  passwordHash?: string;
  role: UserRole;
  lastLogin?: Date;
}

export interface Employee {
  employeeId: string;
  firstName: string;
  lastName: string;
  position: Position;
  department: Department;
  hireDate: Date;
  email: string;
  phone: string;
}

export interface AuditLog {
  logId: string;
  userId: string;
  action: string;
  entityType: string;
  entityId: string;
  timestamp: Date;
  ipAddress: string;
  details?: string;
}

export interface Notification {
  notificationId: string;
  clientId: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
}

// DTOs and helper interfaces
export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
  expiresIn: number;
}

export interface TransferRequest {
  fromAccountId: string;
  toAccountId: string;
  amount: number;
  description?: string;
}

export interface AccountSummary {
  account: Account;
  recentTransactions: Transaction[];
  totalIncoming: number;
  totalOutgoing: number;
}

export interface DashboardData {
  client: Client;
  accounts: Account[];
  recentTransactions: Transaction[];
  totalBalance: number;
  notifications: Notification[];
}
