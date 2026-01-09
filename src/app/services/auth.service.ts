import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { tap, delay, map } from 'rxjs/operators';
import { LoginRequest, LoginResponse, User, UserRole } from '../models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'current_user';
  
  private currentUserSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor() {}

  private getUserFromStorage(): User | null {
    const userJson = localStorage.getItem(this.USER_KEY);
    return userJson ? JSON.parse(userJson) : null;
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    // Mock authentication - replace with actual API call
    // return this.http.post<LoginResponse>('/api/auth/login', credentials);
    
    return of({
      token: 'mock-jwt-token-' + Date.now(),
      user: {
        userId: '1',
        clientId: 'client-1',
        username: credentials.username,
        role: UserRole.CLIENT,
        lastLogin: new Date()
      },
      expiresIn: 3600
    }).pipe(
      delay(500),
      tap(response => {
        localStorage.setItem(this.TOKEN_KEY, response.token);
        localStorage.setItem(this.USER_KEY, JSON.stringify(response.user));
        this.currentUserSubject.next(response.user);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.currentUserSubject.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  hasRole(role: UserRole): boolean {
    const user = this.getCurrentUser();
    return user?.role === role;
  }

  registerUser(userData: any): Observable<LoginResponse> {
    // Mock registration - replace with actual API call
    // return this.http.post<LoginResponse>('/api/auth/register', userData);
    
    return of({
      token: 'mock-jwt-token-' + Date.now(),
      user: {
        userId: Date.now().toString(),
        username: userData.username,
        role: UserRole.CLIENT,
        lastLogin: new Date()
      },
      expiresIn: 3600
    }).pipe(
      delay(500),
      tap(response => {
        localStorage.setItem(this.TOKEN_KEY, response.token);
        localStorage.setItem(this.USER_KEY, JSON.stringify(response.user));
        this.currentUserSubject.next(response.user);
      })
    );
  }

  resetPassword(email: string): Observable<{ success: boolean; message: string }> {
    // Mock password reset - replace with actual API call
    return of({
      success: true,
      message: 'Password reset instructions sent to ' + email
    }).pipe(delay(500));
  }
}
