import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly storageKey = 'customer_token';

  readonly isAuthenticated = signal(this.getToken() !== null);

  getUserName(): string {
    const payload = this.getTokenPayload();
    return (
      payload?.['name'] ??
      payload?.['preferred_username'] ??
      payload?.['username'] ??
      payload?.['email'] ??
      'Usuario'
    );
  }

  getUserCode(): string | null {
    const payload = this.getTokenPayload();
    return (
      payload?.['codigo'] ??
      payload?.['customer_code'] ??
      payload?.['customerCode'] ??
      null
    );
  }

  getUserAddress(): string | null {
    const payload = this.getTokenPayload();
    return (
      payload?.['direccion'] ??
      null
    );
  }

  getUserDisplayName(): string {
    const userName = this.getUserName();
    const userCode = this.getUserCode();
    return userCode ? `${userName} (${userCode})` : userName;
  }

  getToken(): string | null {
    return localStorage.getItem(this.storageKey);
  }

  private getTokenPayload(): Record<string, string> | null {
    const token = this.getToken();
    if (!token) {
      return null;
    }

    const parts = token.split('.');
    if (parts.length < 2) {
      return null;
    }

    try {
      const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const padded = base64.padEnd(base64.length + (4 - (base64.length % 4 || 4)) % 4, '=');
      const json = atob(padded);
      return JSON.parse(json) as Record<string, string>;
    } catch {
      return null;
    }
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
