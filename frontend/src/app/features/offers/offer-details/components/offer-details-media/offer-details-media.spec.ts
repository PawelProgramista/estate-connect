import { TestBed } from '@angular/core/testing';
import { Offer } from '../../../offer.model';
import { OfferDetailsMedia } from './offer-details-media';

describe('OfferDetailsMedia', () => {
  const baseOffer: Offer = {
    id: 7,
    title: 'Apartament z widokiem na park',
    city: 'Gdańsk',
    district: 'Oliwa',
    street: 'ul. Opacka 4',
    area: 68,
    price: 920000,
    numberOfRooms: 3,
    description: 'Opis nieruchomości.',
    status: 'ACTIVE',
    propertyType: 'HOUSE',
    imageUrl: '/images/offers/7.jpg',
    createdAt: '2026-12-01T10:00:00Z',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfferDetailsMedia],
    }).compileComponents();
  });

  it('should render offer photo and property type badge', () => {
    const fixture = TestBed.createComponent(OfferDetailsMedia);
    fixture.componentRef.setInput('offer', baseOffer);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('img.media-image')?.getAttribute('src')).toBe('/images/offers/7.jpg');
    expect(el.textContent).toContain('Dom');
  });

  it('should render placeholder when imageUrl is null or blank', () => {
    const fixture = TestBed.createComponent(OfferDetailsMedia);
    fixture.componentRef.setInput('offer', { ...baseOffer, imageUrl: '   ' });
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('img.media-image')).toBeNull();
    expect(el.querySelector('.media-placeholder')).toBeTruthy();
    expect(el.textContent).toContain('Brak zdjęcia nieruchomości');
  });
});
