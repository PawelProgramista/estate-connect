import { TestBed } from '@angular/core/testing';
import { Offer } from '../../../offer.model';
import { OfferDetailsLocation } from './offer-details-location';

describe('OfferDetailsLocation', () => {
  const mockOffer: Offer = {
    id: 1,
    title: 'Apartament nad morzem',
    city: 'Gdańsk',
    district: 'Wrzeszcz',
    street: 'al. Grunwaldzka 10',
    area: 60,
    price: 850000,
    numberOfRooms: 3,
    description: 'Opis',
    status: 'ACTIVE',
    propertyType: 'APARTMENT',
    imageUrl: null,
    createdAt: '2026-12-01T10:00:00Z',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfferDetailsLocation],
    }).compileComponents();
  });

  it('should render city, district, and street in the location map section', () => {
    const fixture = TestBed.createComponent(OfferDetailsLocation);
    fixture.componentRef.setInput('offer', mockOffer);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('Lokalizacja');
    expect(el.textContent).toContain('Gdańsk, Wrzeszcz');
    expect(el.textContent).toContain('al. Grunwaldzka 10');
    expect(el.querySelector('.location-pin')).toBeTruthy();
    expect(el.querySelector('.location-badge')).toBeTruthy();
  });

  it('should render only city when district is null', () => {
    const fixture = TestBed.createComponent(OfferDetailsLocation);
    fixture.componentRef.setInput('offer', { ...mockOffer, district: null });
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.location-badge-title')?.textContent?.trim()).toBe('Gdańsk');
    expect(el.querySelector('.location-subtitle')?.textContent?.trim()).toBe(
      'Gdańsk — al. Grunwaldzka 10',
    );
  });
});
