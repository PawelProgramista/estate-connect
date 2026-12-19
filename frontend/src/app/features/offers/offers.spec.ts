import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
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
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(OffersPage);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should show loading indicator while request is in progress and then render offer cards', () => {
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
    fixture.detectChanges();

    const req = httpTesting.expectOne('/api/offers');
    req.flush([]);
    fixture.detectChanges();

    const pageEl: HTMLElement = fixture.nativeElement;
    expect(pageEl.querySelectorAll('app-offer-card').length).toBe(0);
    expect(pageEl.textContent).toContain('Brak dostępnych ofert.');
  });

  it('should show error message when request fails', () => {
    fixture.detectChanges();

    const req = httpTesting.expectOne('/api/offers');
    req.flush('Server error', { status: 500, statusText: 'Internal Server Error' });
    fixture.detectChanges();

    const pageEl: HTMLElement = fixture.nativeElement;
    expect(pageEl.querySelector('.offers-error')).toBeTruthy();
    expect(pageEl.textContent).toContain('Nie udało się pobrać ofert.');
  });
});
