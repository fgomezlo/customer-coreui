import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Customer } from '../models/customer.model'
import { AuthService } from './auth.service';
import { RequestUiService } from './request-ui.service';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CustomerService {
  private readonly http = inject(HttpClient);
  private readonly requestUi = inject(RequestUiService);
  private readonly authService = inject(AuthService);
  private readonly baseUrl = environment.baseUri + environment.customerLogin ; //'/api/auth-customer.php';

  // signals that expose state to components
  readonly Customers = signal<Customer[]>([]);
  readonly loading = this.requestUi.loading;
  readonly error = signal<string | null>(null);
  readonly toastMessage = this.requestUi.toastMessage;
  readonly toastColor = this.requestUi.toastColor;

  signIn(payload: { username: string; password: string; recaptcha: string }): Observable<{ message?: string; success?: boolean; token?: string }> {
    this.requestUi.beginRequest();
    this.error.set(null);

    const payloadToSend: Record<string, string> = {
      function: 'signin',
      loguser: payload.username,
      password: payload.password,
      recaptcha: payload.recaptcha
    };

    return this.http.post<{ message?: string; success?: boolean; token?: string }>(this.baseUrl, payloadToSend)
      .pipe(
        tap(response => {
          const message = response?.message ?? 'Sign in successful';

          if (response?.token) {
            this.authService.setToken(response.token);
          }

          this.requestUi.showSuccess(message);
        }),
        catchError(err => {
          console.error(err);
          const message = err?.error?.message ?? 'Failed to sign in';
          this.error.set(message);
          this.requestUi.showError(message);
          return throwError(() => err);
        })
      );
  }

  loadCustomers(): void {
    this.requestUi.beginRequest();
    this.error.set(null);

    this.http.get<Customer[]>(this.baseUrl)
      .pipe(
        tap(Customers => {
          this.Customers.set(Customers);
          this.requestUi.showSuccess('Customers loaded successfully');
        }),
        catchError(err => {
          console.error(err);
          const message = 'Failed to load Customers';
          this.error.set(message);
          this.requestUi.showError(message);
          return throwError(() => err);
        })
      )
      .subscribe();
  }

  createCustomer(payload: Omit<Customer, 'id'>): void {
    this.requestUi.beginRequest();
    this.error.set(null);

    this.http.post<Customer>(this.baseUrl, payload)
      .pipe(
        tap(created => {
          this.Customers.update(list => [...list, created]);
          this.requestUi.showSuccess('Customer created successfully');
        }),
        catchError(err => {
          console.error(err);
          const message = 'Failed to create Customer';
          this.error.set(message);
          this.requestUi.showError(message);
          return throwError(() => err);
        })
      )
      .subscribe();
  }

  deleteCustomer(id: number): void {
    this.requestUi.beginRequest();
    this.error.set(null);

    this.http.delete<void>(`${this.baseUrl}/${id}`)
      .pipe(
        tap(() => {
          this.Customers.update(list => list.filter(u => u.id !== id));
          this.requestUi.showSuccess('Customer deleted successfully');
        }),
        catchError(err => {
          console.error(err);
          const message = 'Failed to delete Customer';
          this.error.set(message);
          this.requestUi.showError(message);
          return throwError(() => err);
        })
      )
      .subscribe();
  }
}
