import { Routes } from '@angular/router';
import { OffersPage } from './features/offers/offers';
import { AdminPage } from './features/admin/admin';
import { SellPage } from './features/sell/sell';
import { ContactPage } from './features/contact/contact';
import { AboutPage } from './features/about/about';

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
  {
    path: 'about',
    component: AboutPage,
  },
  { path: '', redirectTo: 'offers', pathMatch: 'full' },
];
