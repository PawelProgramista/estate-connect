import { Routes } from '@angular/router';
import { AdminPage } from './features/admin/admin';
import { HomePage } from './features/home/home';
import { OffersPage } from './features/offers/offers';
import { SellPage } from './features/sell/sell';
import { ContactPage } from './features/contact/contact';
import { AboutPage } from './features/about/about';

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
  {
    path: 'about',
    component: AboutPage,
  },
];
