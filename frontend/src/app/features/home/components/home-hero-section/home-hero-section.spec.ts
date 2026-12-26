import { registerLocaleData } from '@angular/common';
import localePolish from '@angular/common/locales/pl';
import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomeHeroSection } from './home-hero-section';

registerLocaleData(localePolish);

describe('HomeHeroSection', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeHeroSection],
      providers: [provideRouter([]), { provide: LOCALE_ID, useValue: 'pl' }],
    }).compileComponents();
  });

  it('should create and render hero headline and search form', () => {
    const fixture = TestBed.createComponent(HomeHeroSection);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(fixture.componentInstance).toBeTruthy();
    expect(el.textContent).toContain('Znajdź miejsce,');
    expect(el.querySelector('app-offer-search-form')).toBeTruthy();
  });
});
