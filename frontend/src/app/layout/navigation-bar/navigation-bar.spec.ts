import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NavigationBar } from './navigation-bar';

@Component({ template: '' })
class DummyPage {}

describe('NavigationBar', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavigationBar],
      providers: [
        provideRouter([
          { path: 'oferty', component: DummyPage },
          { path: 'sprzedaj', component: DummyPage },
          { path: 'kontakt', component: DummyPage },
        ]),
      ],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(NavigationBar);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render links for all public routes without admin', () => {
    const fixture = TestBed.createComponent(NavigationBar);
    fixture.detectChanges();

    const navElement: HTMLElement = fixture.nativeElement;
    const desktopLinks = Array.from(
      navElement.querySelectorAll('.navbar-links a'),
    ).map((el) => ({
      text: el.textContent?.trim(),
      href: el.getAttribute('href'),
    }));

    expect(desktopLinks).toEqual([
      { text: 'Oferty', href: '/oferty' },
      { text: 'Sprzedaj nieruchomość', href: '/sprzedaj' },
      { text: 'Kontakt', href: '/kontakt' },
    ]);
    expect(navElement.querySelector('a[href="/admin"]')).toBeNull();
  });

  it('should render visible menu icon and toggle mat-nav-list on click', async () => {
    const fixture = TestBed.createComponent(NavigationBar);
    fixture.detectChanges();

    const navElement: HTMLElement = fixture.nativeElement;
    const menuButton = navElement.querySelector(
      '.navbar-menu-button',
    ) as HTMLButtonElement;
    const menuIcon = menuButton.querySelector('mat-icon');

    expect(menuButton).toBeTruthy();
    expect(menuIcon?.textContent?.trim()).toBe('menu');
    expect(navElement.querySelector('mat-nav-list')).toBeNull();

    menuButton.click();
    fixture.detectChanges();

    expect(menuIcon?.textContent?.trim()).toBe('close');
    const mobileLinks = Array.from(
      navElement.querySelectorAll('mat-nav-list a'),
    ).map((el) => ({
      text: el.textContent?.trim(),
      href: el.getAttribute('href'),
    }));
    expect(mobileLinks).toEqual([
      { text: 'Oferty', href: '/oferty' },
      { text: 'Sprzedaj nieruchomość', href: '/sprzedaj' },
      { text: 'Kontakt', href: '/kontakt' },
    ]);

    const firstMobileLink = navElement.querySelector(
      'mat-nav-list a',
    ) as HTMLAnchorElement;
    firstMobileLink.click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(navElement.querySelector('mat-nav-list')).toBeNull();
    expect(menuIcon?.textContent?.trim()).toBe('menu');
  });
});
