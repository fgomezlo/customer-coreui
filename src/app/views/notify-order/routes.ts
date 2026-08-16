import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./notify-order.component').then(m => m.NotifyOrderComponent),
    data: {
      title: `Notifica tu compra`
    }
  }
];

