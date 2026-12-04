import { Routes } from '@angular/router';
import { OffersPage } from './features/offers/offers';
import { AdminPage } from './features/admin/admin';
import { SellPage } from './features/sell/sell';
import { ContactPage } from './features/contact/contact';

export const routes: Routes = [
  {
    path: 'oferty',
    component: OffersPage,
  },
  {
    path: 'admin',
    component: AdminPage,
  },
  {
    path: 'sprzedaj',
    component: SellPage,
  },
  {
    path: 'kontakt',
    component: ContactPage,
  },
  { path: '', redirectTo: 'oferty', pathMatch: 'full' },
];
