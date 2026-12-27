import { registerLocaleData } from '@angular/common';
import localePolish from '@angular/common/locales/pl';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Component, LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Offer } from '../offer.model';
import { OfferDetailsPage } from './offer-details';

registerLocaleData(localePolish);

@Component({ template: '' })
class DummyPage {}

describe('OfferDetailsPage', () => {
  let httpTesting: HttpTestingController;

  const mockOffer: Offer = {
    id: 1,
    title: 'Kameralne mieszkanie w kamienicy',
    city: 'Gdańsk',
    district: 'Wrzeszcz',
    street: 'al. Grunwaldzka 10',
    area: 54.5,
    price: 1180000,
    numberOfRooms: 3,
    description: 'Wyjątkowy, pełen naturalnego światła apartament zaprojektowany z dbałością o detal.',
    status: 'ACTIVE',
    propertyType: 'APARTMENT',
    imageUrl: '/images/offers/1.jpg',
    createdAt: '2026-12-01T10:00:00Z',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfferDetailsPage],
      providers: [
        provideRouter([
          { path: '', component: DummyPage },
          { path: 'offers', component: DummyPage },
          { path: 'offers/:id', component: OfferDetailsPage },
          { path: 'contact', component: DummyPage },
        ]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: LOCALE_ID, useValue: 'pl' },
      ],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should load and display full offer details in Polish format for /offers/1', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/offers/1', OfferDetailsPage);

    const pageEl: HTMLElement = harness.routeNativeElement!;
    expect(pageEl.querySelector('mat-spinner')).toBeTruthy();

    const req = httpTesting.expectOne('/api/offers/1');
    expect(req.request.method).toBe('GET');
    req.flush(mockOffer);
    harness.detectChanges();

    expect(pageEl.querySelector('mat-spinner')).toBeNull();
    const normalizedText = (pageEl.textContent ?? '').replace(/\s+/g, ' ');
    expect(normalizedText).toContain('Kameralne mieszkanie w kamienicy');
    expect(normalizedText).toContain('Gdańsk, Wrzeszcz, al. Grunwaldzka 10');
    expect(normalizedText).toContain('1 180 000 zł');
    expect(normalizedText).toContain('21 651 zł/m²');
    expect(normalizedText).toContain('54,5 m²');
    expect(normalizedText).toContain('Mieszkanie');
    expect(normalizedText).toContain('Wyjątkowy, pełen naturalnego światła apartament');
    expect(pageEl.querySelector('img.media-image')?.getAttribute('src')).toBe('/images/offers/1.jpg');
    expect(pageEl.querySelector('app-offer-details-location')).toBeTruthy();
    expect(pageEl.querySelector('app-offer-inquiry-placeholder')).toBeTruthy();
  });

  it('should display placeholder graphic when imageUrl is empty', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/offers/2', OfferDetailsPage);

    const req = httpTesting.expectOne('/api/offers/2');
    req.flush({ ...mockOffer, id: 2, imageUrl: null });
    harness.detectChanges();

    const pageEl: HTMLElement = harness.routeNativeElement!;
    expect(pageEl.querySelector('img.media-image')).toBeNull();
    expect(pageEl.querySelector('.media-placeholder')).toBeTruthy();
  });

  it('should display not-found message when /offers/9999 returns 404', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/offers/9999', OfferDetailsPage);

    const req = httpTesting.expectOne('/api/offers/9999');
    req.flush('Not Found', { status: 404, statusText: 'Not Found' });
    harness.detectChanges();

    const pageEl: HTMLElement = harness.routeNativeElement!;
    expect(pageEl.textContent).toContain('Nie znaleziono takiej oferty');
    expect(pageEl.querySelector('a[href="/offers"]')).toBeTruthy();
  });

  it('should display error message on server failure and allow retrying', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/offers/1', OfferDetailsPage);

    const req = httpTesting.expectOne('/api/offers/1');
    req.flush('Server error', { status: 500, statusText: 'Internal Server Error' });
    harness.detectChanges();

    const pageEl: HTMLElement = harness.routeNativeElement!;
    expect(pageEl.textContent).toContain('Nie udało się pobrać oferty');

    pageEl.querySelector<HTMLButtonElement>('.retry-button')!.click();
    harness.detectChanges();

    const retryReq = httpTesting.expectOne('/api/offers/1');
    retryReq.flush(mockOffer);
    harness.detectChanges();

    expect(pageEl.textContent).toContain('Kameralne mieszkanie w kamienicy');
  });

  it('should display not-found message without HTTP call when route id is invalid', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/offers/abc', OfferDetailsPage);

    const pageEl: HTMLElement = harness.routeNativeElement!;
    expect(pageEl.textContent).toContain('Nie znaleziono takiej oferty');
  });
});
