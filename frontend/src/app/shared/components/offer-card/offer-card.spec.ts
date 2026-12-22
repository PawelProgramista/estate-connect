import { registerLocaleData } from '@angular/common';
import localePolish from '@angular/common/locales/pl';
import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Offer } from '../../../features/offers/offer.model';
import { OfferCard } from './offer-card';

registerLocaleData(localePolish);

describe('OfferCard', () => {
  const mockOffer: Offer = {
    id: 1,
    title: 'Nowoczesne mieszkanie z balkonem',
    city: 'Gdańsk',
    district: 'Wrzeszcz',
    street: 'aleja Grunwaldzka 10',
    area: 54.5,
    price: 685000,
    numberOfRooms: 3,
    description: 'Jasne mieszkanie blisko komunikacji.',
    status: 'ACTIVE',
    propertyType: 'APARTMENT',
    imageUrl: '/images/offers/1.jpg',
    createdAt: '2026-12-01T10:00:00Z',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfferCard],
      providers: [{ provide: LOCALE_ID, useValue: 'pl' }],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(OfferCard);
    fixture.componentRef.setInput('offer', mockOffer);
    fixture.detectChanges();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render title, city, district, price, area, and number of rooms', () => {
    const fixture = TestBed.createComponent(OfferCard);
    fixture.componentRef.setInput('offer', mockOffer);
    fixture.detectChanges();

    const cardEl: HTMLElement = fixture.nativeElement;
    expect(cardEl.querySelector('mat-card-title')?.textContent?.trim()).toBe(
      'Nowoczesne mieszkanie z balkonem',
    );
    expect(cardEl.querySelector('mat-card-subtitle')?.textContent).toContain('Gdańsk, Wrzeszcz');
    const normalizedText = (text: string | null | undefined) => (text ?? '').replace(/\s/g, ' ');
    expect(normalizedText(cardEl.querySelector('.offer-price')?.textContent)).toContain(
      '685 000 zł',
    );
    expect(normalizedText(cardEl.textContent)).toContain('54,5 m²');
    expect(cardEl.textContent).toContain('3 pok.');
  });
});
