import { Routes } from '@angular/router';
import { OffersPage } from './features/offers/offers';
import { AdminPage } from './features/admin/admin';
import { SellPage } from './features/sell/sell';
import { ContactPage } from './features/contact/contact';

export const routes: Routes = [
  {
    path: 'offers',
    component: OffersPage,
  },
  {
    path: 'admin',
    component: AdminPage,
  },
  {
    path: 'sell',
    component: SellPage,
  },
  {
    path: 'contact',
    component: ContactPage,
  },
  { path: '', redirectTo: 'offers', pathMatch: 'full' },
];
