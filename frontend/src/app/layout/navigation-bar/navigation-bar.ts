import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { BrandLogo } from '../../shared/components/brand-logo/brand-logo';
import { AnnouncementBar } from './announcement-bar/announcement-bar';
import { MatDividerModule } from '@angular/material/divider';

interface NavLink {
  readonly path: string;
  readonly label: string;
}

@Component({
  selector: 'app-navigation-bar',
  imports: [
    MatDividerModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatListModule,
    RouterLink,
    RouterLinkActive,
    BrandLogo,
    AnnouncementBar,
  ],
  templateUrl: './navigation-bar.html',
  styleUrl: './navigation-bar.scss',
})
export class NavigationBar {
  protected readonly isMobileMenuOpen = signal(false);

  protected readonly navLinks: readonly NavLink[] = [
    { path: '/', label: 'Strona główna' },
    { path: '/offers', label: 'Oferty nieruchomości' },
    { path: '/sell', label: 'Sprzedaj nieruchomość' },
    { path: '/about', label: 'O nas' },
    { path: '/contact', label: 'Kontakt' },
  ];

  protected toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((open) => !open);
  }

  protected closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }
}
