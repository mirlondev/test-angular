import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login').then((m) => m.Login)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard').then((m) => m.Dashboard),
    canActivate: [authGuard]
  },
  {
    path: 'clients',
    loadComponent: () => import('./components/clients/client-list/client-list').then((m) => m.ClientList),
    canActivate: [authGuard]
  },
  {
    path: 'accounts',
    loadComponent: () => import('./components/accounts/account-list/account-list').then((m) => m.AccountList),
    canActivate: [authGuard]
  },
  {
    path: 'transactions',
    loadComponent: () => import('./components/transactions/transaction-list/transaction-list').then((m) => m.TransactionList),
    canActivate: [authGuard]
  },
  {
    path: 'transfer',
    loadComponent: () => import('./components/transfer/transfer').then((m) => m.Transfer),
    canActivate: [authGuard]
  },
  {
    path: 'notifications',
    loadComponent: () => import('./components/notifications/notifications').then((m) => m.Notifications),
    canActivate: [authGuard]
  },
  {
    path: 'profile',
    loadComponent: () => import('./components/profile/profile').then((m) => m.Profile),
    canActivate: [authGuard]
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home').then((m) => m.Home)
  },
  {
    path: 'about',
    loadComponent: () => import('./about/about').then((m) => m.About)
  },
  {
    path: 'products',
    loadComponent: () => import('./products/products').then((m) => m.Products)
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];

