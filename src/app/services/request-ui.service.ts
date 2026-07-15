import { Injectable, signal } from '@angular/core';

export type ToastColor = 'success' | 'danger' | 'warning' | 'info';

@Injectable({ providedIn: 'root' })
export class RequestUiService {
  readonly loading = signal(false);
  readonly toastMessage = signal<string | null>(null);
  readonly toastColor = signal<ToastColor>('info');

  beginRequest(): void {
    this.loading.set(true);
    this.toastMessage.set(null);
  }

  endRequest(): void {
    this.loading.set(false);
  }

  showSuccess(message: string): void {
    this.toastMessage.set(message);
    this.toastColor.set('success');
    this.endRequest();
  }

  showError(message: string): void {
    this.toastMessage.set(message);
    this.toastColor.set('danger');
    this.endRequest();
  }
}
