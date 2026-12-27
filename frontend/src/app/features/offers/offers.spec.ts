import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Offer } from './offer.model';
import { OffersPage } from './offers';

describe('Offers Page', () => {
  let fixture: ComponentFixture<OffersPage>;
  let httpTesting: HttpTestingController;

  const mockOffers: Offer[] = [
    {
      id: 1,
      title: 'Mieszkanie 3-pokojowe',
      city: 'Gdańsk',
      district: 'Wrzeszcz',
      street: 'aleja Grunwaldzka 10',
      area: 58,
      price: 720000,
      numberOfRooms: 3,
      description: 'Opis',
      status: 'ACTIVE',
      propertyType: 'APARTMENT',
      imageUrl: '/images/offers/2.jpg',
      createdAt: '2026-12-01T10:00:00Z',
    },
    {
      id: 2,
      title: 'Kawalerka w centrum',
      city: 'Gdynia',
      district: 'Śródmieście',
      street: 'ul. Świętojańska 5',
      area: 30,
      price: 450000,
      numberOfRooms: 1,
      description: 'Opis 2',
      status: 'ACTIVE',
      propertyType: 'STUDIO',
      imageUrl: '/images/offers/2.jpg',
      createdAt: '2026-12-02T10:00:00Z',
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OffersPage],
      providers: [
        provideRouter([{ path: 'offers', component: OffersPage }]),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should show loading indicator while request is in progress and then render offer cards', () => {
    fixture = TestBed.createComponent(OffersPage);
    fixture.detectChanges();

    const pageEl: HTMLElement = fixture.nativeElement;
    expect(pageEl.querySelector('mat-spinner')).toBeTruthy();

    const req = httpTesting.expectOne('/api/offers');
    expect(req.request.method).toBe('GET');
    req.flush(mockOffers);
    fixture.detectChanges();

    expect(pageEl.querySelector('mat-spinner')).toBeNull();
    expect(pageEl.querySelectorAll('app-offer-card').length).toBe(2);
  });

  it('should show empty message when there are no offers', () => {
    fixture = TestBed.createComponent(OffersPage);
    fixture.detectChanges();

    const req = httpTesting.expectOne('/api/offers');
    req.flush([]);
    fixture.detectChanges();

    const pageEl: HTMLElement = fixture.nativeElement;
    expect(pageEl.querySelectorAll('app-offer-card').length).toBe(0);
    expect(pageEl.textContent).toContain('Brak dostępnych ofert.');
  });

  it('should show error message when request fails', () => {
    fixture = TestBed.createComponent(OffersPage);
    fixture.detectChanges();

    const req = httpTesting.expectOne('/api/offers');
    req.flush('Server error', { status: 500, statusText: 'Internal Server Error' });
    fixture.detectChanges();

    const pageEl: HTMLElement = fixture.nativeElement;
    expect(pageEl.querySelector('.offers-error')).toBeTruthy();
    expect(pageEl.textContent).toContain('Nie udało się pobrać ofert.');
  });

  it('should forward query parameters including propertyType from URL to GET /api/offers', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(
      '/offers?city=Gda%C5%84sk&district=Wrzeszcz&propertyType=APARTMENT&minPrice=500000&maxPrice=800000&minArea=40&maxArea=100&minNumberOfRooms=3',
      OffersPage,
    );

    const optionsReq = httpTesting.expectOne(
      (request) => request.url === '/api/offers' && request.params.keys().length === 0,
    );
    optionsReq.flush(mockOffers);

    const req = httpTesting.expectOne(
      (request) =>
        request.url === '/api/offers' &&
        request.params.get('city') === 'Gdańsk' &&
        request.params.get('district') === 'Wrzeszcz' &&
        request.params.get('propertyType') === 'APARTMENT' &&
        request.params.get('minPrice') === '500000' &&
        request.params.get('maxPrice') === '800000' &&
        request.params.get('minArea') === '40' &&
        request.params.get('maxArea') === '100' &&
        request.params.get('minNumberOfRooms') === '3',
    );
    expect(req.request.method).toBe('GET');
    req.flush([mockOffers[0]]);
    harness.detectChanges();

    const pageEl: HTMLElement = harness.routeNativeElement!;
    expect(pageEl.querySelectorAll('app-offer-card').length).toBe(1);
    expect(pageEl.querySelector('app-offer-search-form')).toBeTruthy();
  });

  it('should retry loading all filter options after a network error on filtered navigation', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/offers?city=Gda%C5%84sk', OffersPage);

    const firstOptionsRequest = httpTesting.expectOne(
      (request) => request.url === '/api/offers' && request.params.keys().length === 0,
    );
    firstOptionsRequest.flush('Server error', {
      status: 500,
      statusText: 'Internal Server Error',
    });

    const firstFilteredRequest = httpTesting.expectOne(
      (request) => request.url === '/api/offers' && request.params.get('city') === 'Gdańsk',
    );
    firstFilteredRequest.flush([mockOffers[0]]);

    await harness.navigateByUrl('/offers?city=Gdynia', OffersPage);

    const retryOptionsRequest = httpTesting.expectOne(
      (request) => request.url === '/api/offers' && request.params.keys().length === 0,
    );
    retryOptionsRequest.flush(mockOffers);

    const secondFilteredRequest = httpTesting.expectOne(
      (request) => request.url === '/api/offers' && request.params.get('city') === 'Gdynia',
    );
    secondFilteredRequest.flush([mockOffers[1]]);

    await harness.navigateByUrl('/offers?city=Gda%C5%84sk', OffersPage);

    const thirdFilteredRequest = httpTesting.expectOne(
      (request) => request.url === '/api/offers' && request.params.get('city') === 'Gdańsk',
    );
    thirdFilteredRequest.flush([mockOffers[0]]);
  });

  it('should retry loading all filter options when initial unfiltered load fails', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/offers', OffersPage);

    const initialRequest = httpTesting.expectOne(
      (request) => request.url === '/api/offers' && request.params.keys().length === 0,
    );
    initialRequest.flush('Server error', {
      status: 500,
      statusText: 'Internal Server Error',
    });

    await harness.navigateByUrl('/offers?city=Gda%C5%84sk', OffersPage);

    const retryOptionsRequest = httpTesting.expectOne(
      (request) => request.url === '/api/offers' && request.params.keys().length === 0,
    );
    retryOptionsRequest.flush(mockOffers);

    const filteredRequest = httpTesting.expectOne(
      (request) => request.url === '/api/offers' && request.params.get('city') === 'Gdańsk',
    );
    filteredRequest.flush([mockOffers[0]]);
  });
});
