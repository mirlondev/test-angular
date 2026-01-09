// Client-related enums
export enum ClientStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED',
  CLOSED = 'CLOSED'
}

// Account-related enums
export enum AccountType {
  CHECKING = 'CHECKING',
  SAVINGS = 'SAVINGS',
  CREDIT = 'CREDIT',
  LOAN = 'LOAN',
  MORTGAGE = 'MORTGAGE',
  INVESTMENT = 'INVESTMENT',
  BUSINESS = 'BUSINESS'
}

export enum AccountStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  FROZEN = 'FROZEN',
  CLOSED = 'CLOSED',
  DORMANT = 'DORMANT'
}

// Transaction-related enums
export enum TransactionStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
  PROCESSING = 'PROCESSING'
}

export enum TransactionCategory {
  TRANSFER = 'TRANSFER',
  DEPOSIT = 'DEPOSIT',
  WITHDRAWAL = 'WITHDRAWAL',
  PAYMENT = 'PAYMENT',
  REFUND = 'REFUND',
  FEE = 'FEE',
  INTEREST = 'INTEREST'
}

// Payment-related enums
export enum PaymentFrequency {
  ONE_TIME = 'ONE_TIME',
  WEEKLY = 'WEEKLY',
  BIWEEKLY = 'BIWEEKLY',
  MONTHLY = 'MONTHLY',
  QUARTERLY = 'QUARTERLY',
  ANNUALLY = 'ANNUALLY'
}

export enum PaymentStatus {
  SCHEDULED = 'SCHEDULED',
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED'
}

// Card-related enums
export enum CardType {
  VISA = 'VISA',
  MASTERCARD = 'MASTERCARD',
  AMEX = 'AMEX',
  DISCOVER = 'DISCOVER',
  DEBIT = 'DEBIT'
}

// Loan-related enums
export enum LoanType {
  PERSONAL = 'PERSONAL',
  AUTO = 'AUTO',
  HOME = 'HOME',
  STUDENT = 'STUDENT',
  BUSINESS = 'BUSINESS',
  MORTGAGE = 'MORTGAGE'
}

// Investment-related enums
export enum InvestmentType {
  STOCKS = 'STOCKS',
  BONDS = 'BONDS',
  MUTUAL_FUNDS = 'MUTUAL_FUNDS',
  ETF = 'ETF',
  REAL_ESTATE = 'REAL_ESTATE',
  CRYPTOCURRENCY = 'CRYPTOCURRENCY',
  CD = 'CD'
}

// User-related enums
export enum UserRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  EMPLOYEE = 'EMPLOYEE',
  CLIENT = 'CLIENT',
  AUDITOR = 'AUDITOR'
}

// Notification-related enums
export enum NotificationType {
  TRANSACTION = 'TRANSACTION',
  PAYMENT_DUE = 'PAYMENT_DUE',
  LOW_BALANCE = 'LOW_BALANCE',
  SECURITY_ALERT = 'SECURITY_ALERT',
  ACCOUNT_UPDATE = 'ACCOUNT_UPDATE',
  LOAN_APPROVED = 'LOAN_APPROVED',
  LOAN_DENIED = 'LOAN_DENIED',
  SYSTEM = 'SYSTEM'
}

// Employee-related enums
export enum Position {
  TELLER = 'TELLER',
  CUSTOMER_SERVICE = 'CUSTOMER_SERVICE',
  LOAN_OFFICER = 'LOAN_OFFICER',
  BRANCH_MANAGER = 'BRANCH_MANAGER',
  FINANCIAL_ADVISOR = 'FINANCIAL_ADVISOR',
  ACCOUNTANT = 'ACCOUNTANT',
  IT_SUPPORT = 'IT_SUPPORT'
}

export enum Department {
  CUSTOMER_SERVICE = 'CUSTOMER_SERVICE',
  LOANS = 'LOANS',
  INVESTMENTS = 'INVESTMENTS',
  OPERATIONS = 'OPERATIONS',
  IT = 'IT',
  COMPLIANCE = 'COMPLIANCE',
  MANAGEMENT = 'MANAGEMENT'
}
