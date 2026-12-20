import { registerLocaleData } from '@angular/common';
import localePolish from '@angular/common/locales/pl';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Component, LOCALE_ID } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Offer, PropertyType } from '../offers/offer.model';
import { HomePage } from './home';

registerLocaleData(localePolish);

@Component({ template: '' })
class DummyPage {}

describe('HomePage', () => {
  let fixture: ComponentFixture<HomePage>;
  let httpTesting: HttpTestingController;
  let router: Router;

  const mockOffers: Offer[] = [
    {
      id: 1,
      title: 'Apartament 1',
      city: 'Gdańsk',
      district: 'Wrzeszcz',
      street: 'al. Grunwaldzka 10',
      area: 58,
      price: 720000,
      numberOfRooms: 3,
      description: 'Opis 1',
      status: 'ACTIVE',
      propertyType: 'APARTMENT',
      imageUrl: '/images/offers/1.jpg',
      createdAt: '2026-12-01T10:00:00Z',
    },
    {
      id: 2,
      title: 'Apartament 2',
      city: 'Gdynia',
      district: 'Śródmieście',
      street: 'ul. Świętojańska 5',
      area: 45,
      price: 550000,
      numberOfRooms: 2,
      description: 'Opis 2',
      status: 'ACTIVE',
      propertyType: 'APARTMENT',
      imageUrl: '/images/offers/2.jpg',
      createdAt: '2026-12-02T10:00:00Z',
    },
    {
      id: 3,
      title: 'Apartament 3',
      city: 'Sopot',
      district: 'Dolny Sopot',
      street: 'ul. Bohaterów Monte Cassino 12',
      area: 72,
      price: 1150000,
      numberOfRooms: 3,
      description: 'Opis 3',
      status: 'ACTIVE',
      propertyType: 'APARTMENT',
      imageUrl: '/images/offers/3.jpg',
      createdAt: '2026-12-03T10:00:00Z',
    },
    {
      id: 4,
      title: 'Apartament 4',
      city: 'Gdańsk',
      district: 'Oliwa',
      street: 'ul. Opacka 4',
      area: 64,
      price: 890000,
      numberOfRooms: 3,
      description: 'Opis 4',
      status: 'ACTIVE',
      propertyType: 'APARTMENT',
      imageUrl: '/images/offers/4.jpg',
      createdAt: '2026-12-04T10:00:00Z',
    },
    {
      id: 5,
      title: 'Apartament 5',
      city: 'Gdańsk',
      district: 'Przymorze',
      street: 'ul. Obrońców Wybrzeża 8',
      area: 50,
      price: 630000,
      numberOfRooms: 2,
      description: 'Opis 5',
      status: 'ACTIVE',
      propertyType: 'APARTMENT',
      imageUrl: '/images/offers/5.jpg',
      createdAt: '2026-12-05T10:00:00Z',
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [
        provideRouter([
          { path: 'offers', component: DummyPage },
          { path: 'sell', component: DummyPage },
          { path: 'contact', component: DummyPage },
        ]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: LOCALE_ID, useValue: 'pl' },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    httpTesting = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should render all home sections and up to 4 active offers', () => {
    fixture.detectChanges();

    const req = httpTesting.expectOne('/api/offers');
    expect(req.request.method).toBe('GET');
    req.flush(mockOffers);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('Znajdź miejsce,');
    expect(el.textContent).toContain('Nieruchomości warte uwagi');
    expect(el.textContent).toContain('Chcesz sprzedać mieszkanie?');
    expect(el.textContent).toContain('Standard obsługi, który daje spokój');
    expect(el.textContent).toContain('Porozmawiajmy o Twojej nieruchomości.');
    expect(el.querySelectorAll('.trust-item').length).toBe(4);
    expect(el.querySelectorAll('.seller-steps li').length).toBe(3);
    expect(el.querySelectorAll('.benefit-card').length).toBe(4);
    expect(el.querySelectorAll('app-offer-card').length).toBe(4);
  });

  it('should navigate to /offers with selected search query params', async () => {
    fixture.detectChanges();
    httpTesting.expectOne('/api/offers').flush(mockOffers);
    fixture.detectChanges();

    const component = fixture.componentInstance as unknown as {
      searchForm: {
        setValue: (value: {
          city: string;
          propertyType: PropertyType | '';
          priceRange: string;
          minNumberOfRooms: number | null;
        }) => void;
      };
      onSearch: () => void;
    };

    component.searchForm.setValue({
      city: 'Gdańsk',
      propertyType: 'APARTMENT',
      priceRange: '500k-800k',
      minNumberOfRooms: 3,
    });
    component.onSearch();
    await fixture.whenStable();

    const parsedUrl = router.parseUrl(router.url);
    expect(parsedUrl.root.children['primary']?.segments.map((s) => s.path)).toEqual(['offers']);
    expect(parsedUrl.queryParams).toEqual({
      city: 'Gdańsk',
      propertyType: 'APARTMENT',
      minPrice: '500000',
      maxPrice: '800000',
      minNumberOfRooms: '3',
    });
  });
});
