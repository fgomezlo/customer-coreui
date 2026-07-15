import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly storageKey = 'customer_token';

  readonly isAuthenticated = signal(this.getToken() !== null);

  getToken(): string | null {
    return localStorage.getItem(this.storageKey);
  }

  setToken(token: string): void {
    localStorage.setItem(this.storageKey, token);
    this.isAuthenticated.set(true);
  }

  clearToken(): void {
    localStorage.removeItem(this.storageKey);
    this.isAuthenticated.set(false);
  }
}
