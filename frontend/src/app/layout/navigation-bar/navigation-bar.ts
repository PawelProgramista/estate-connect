import { Component, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { IsActiveMatchOptions, RouterLink, RouterLinkActive } from '@angular/router';

interface NavLink {
  readonly path: string;
  readonly label: string;
  readonly fragment?: string;
  readonly activeOptions: IsActiveMatchOptions;
}

const EXACT_MATCH: IsActiveMatchOptions = {
  paths: 'exact',
  queryParams: 'ignored',
  fragment: 'exact',
  matrixParams: 'ignored',
};

const SUBSET_MATCH: IsActiveMatchOptions = {
  paths: 'subset',
  queryParams: 'ignored',
  fragment: 'ignored',
  matrixParams: 'ignored',
};

@Component({
  selector: 'app-navigation-bar',
  imports: [MatButtonModule, MatIconModule, MatListModule, RouterLink, RouterLinkActive],
  templateUrl: './navigation-bar.html',
  styleUrl: './navigation-bar.scss',
})
export class NavigationBar {
  protected readonly isMobileMenuOpen = signal(false);

  protected readonly navLinks: readonly NavLink[] = [
    { path: '/', label: 'Strona główna', activeOptions: EXACT_MATCH },
    { path: '/offers', label: 'Oferty nieruchomości', activeOptions: SUBSET_MATCH },
    { path: '/sell', label: 'Sprzedaj nieruchomość', activeOptions: SUBSET_MATCH },
    { path: '/', fragment: 'o-nas', label: 'O nas', activeOptions: EXACT_MATCH },
    { path: '/contact', label: 'Kontakt', activeOptions: SUBSET_MATCH },
  ];

  protected toggleMobileMenu(): void {
    this.isMobileMenuOpen.update((open) => !open);
  }

  protected closeMobileMenu(): void {
    this.isMobileMenuOpen.set(false);
  }
}
