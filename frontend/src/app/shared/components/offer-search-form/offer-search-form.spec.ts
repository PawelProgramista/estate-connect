import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { OfferSearchForm } from './offer-search-form';

@Component({ template: '' })
class DummyOffersPage {}

describe('OfferSearchForm', () => {
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfferSearchForm],
      providers: [provideRouter([{ path: 'offers', component: DummyOffersPage }])],
    }).compileComponents();

    router = TestBed.inject(Router);
  });

  it('should submit selected compact form controls as /offers query params', async () => {
    const fixture = TestBed.createComponent(OfferSearchForm);
    fixture.componentRef.setInput('variant', 'compact');
    fixture.componentRef.setInput('availableCities', ['Gdańsk', 'Gdynia']);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;

    const cityInput = el.querySelector<HTMLInputElement>('input[formControlName="city"]')!;
    cityInput.value = 'Gdynia';
    cityInput.dispatchEvent(new Event('input'));

    const typeSelect = el.querySelector<HTMLSelectElement>('select[formControlName="propertyType"]')!;
    typeSelect.value = 'HOUSE';
    typeSelect.dispatchEvent(new Event('change'));

    const priceSelect = el.querySelector<HTMLSelectElement>('select[formControlName="priceRange"]')!;
    const priceOption = Array.from(priceSelect.options).find(
      (option) => option.textContent?.trim() === 'powyżej 1 200 000 zł',
    )!;
    priceSelect.value = priceOption.value;
    priceSelect.dispatchEvent(new Event('change'));

    const roomsSelect = el.querySelector<HTMLSelectElement>(
      'select[formControlName="minNumberOfRooms"]',
    )!;
    const room4Option = Array.from(roomsSelect.options).find(
      (option) => option.textContent?.trim() === '4+',
    )!;
    roomsSelect.value = room4Option.value;
    roomsSelect.dispatchEvent(new Event('change'));

    el.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    await fixture.whenStable();

    const parsedUrl = router.parseUrl(router.url);
    expect(parsedUrl.root.children['primary']?.segments.map((s) => s.path)).toEqual(['offers']);
    expect(parsedUrl.queryParams).toEqual({
      city: 'Gdynia',
      propertyType: 'HOUSE',
      minPrice: '1200000',
      minNumberOfRooms: '4',
    });
  });
});
