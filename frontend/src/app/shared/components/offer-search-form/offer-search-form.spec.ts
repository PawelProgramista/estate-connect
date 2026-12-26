import { OverlayContainer } from '@angular/cdk/overlay';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { OfferSearchForm } from './offer-search-form';

@Component({ template: '' })
class DummyOffersPage {}

describe('OfferSearchForm', () => {
  let router: Router;
  let overlayContainer: OverlayContainer;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfferSearchForm],
      providers: [provideRouter([{ path: 'offers', component: DummyOffersPage }])],
    }).compileComponents();

    router = TestBed.inject(Router);
    overlayContainer = TestBed.inject(OverlayContainer);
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

    const selectOptionByText = (controlName: string, optionText: string): void => {
      el.querySelector<HTMLElement>(`mat-select[formControlName="${controlName}"]`)!.click();
      fixture.detectChanges();
      const option = Array.from(
        overlayContainer.getContainerElement().querySelectorAll<HTMLElement>('mat-option'),
      ).find((item) => item.textContent?.trim() === optionText)!;
      option.click();
      fixture.detectChanges();
    };

    selectOptionByText('propertyType', 'Dom');
    selectOptionByText('priceRange', 'powyżej 1 200 000 zł');
    selectOptionByText('minNumberOfRooms', '4+');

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
