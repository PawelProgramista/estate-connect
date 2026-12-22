import { Routes } from '@angular/router';
import { AdminPage } from './features/admin/admin';
import { ContactPage } from './features/contact/contact';
import { HomePage } from './features/home/home';
import { OffersPage } from './features/offers/offers';
import { SellPage } from './features/sell/sell';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
    pathMatch: 'full',
  },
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
];
