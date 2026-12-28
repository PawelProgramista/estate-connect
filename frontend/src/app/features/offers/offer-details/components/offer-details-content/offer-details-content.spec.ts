import { registerLocaleData } from '@angular/common';
import localePolish from '@angular/common/locales/pl';
import { LOCALE_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Offer } from '../../../offer.model';
import { OfferDetailsContent } from './offer-details-content';

registerLocaleData(localePolish);

describe('OfferDetailsContent', () => {
  const mockOffer: Offer = {
    id: 12,
    title: 'Przestronna kawalerka w centrum',
    city: 'Gdynia',
    district: 'Śródmieście',
    street: 'ul. Świętojańska 18',
    area: 32.5,
    price: 495000,
    numberOfRooms: 1,
    description: 'Jasne wnętrze po generalnym remoncie.',
    status: 'ACTIVE',
    propertyType: 'STUDIO',
    imageUrl: null,
    createdAt: '2026-12-01T10:00:00Z',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfferDetailsContent],
      providers: [{ provide: LOCALE_ID, useValue: 'pl' }],
    }).compileComponents();
  });

  it('should render full offer parameters, address, price, and description in Polish format', () => {
    const fixture = TestBed.createComponent(OfferDetailsContent);
    fixture.componentRef.setInput('offer', mockOffer);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    const normalizedText = (el.textContent ?? '').replace(/\s+/g, ' ');
    expect(normalizedText).toContain('ID: N-12');
    expect(normalizedText).toContain('Przestronna kawalerka w centrum');
    expect(normalizedText).toContain('Gdynia, Śródmieście, ul. Świętojańska 18');
    expect(normalizedText).toContain('495 000 zł');
    expect(normalizedText).toContain('15 231 zł/m²');
    expect(normalizedText).toContain('32,5 m²');
    expect(normalizedText).toContain('Kawalerka');
    expect(normalizedText).toContain('Jasne wnętrze po generalnym remoncie.');
  });

  it('should format address without district when district is null', () => {
    const fixture = TestBed.createComponent(OfferDetailsContent);
    fixture.componentRef.setInput('offer', { ...mockOffer, district: null });
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    const addressText = el.querySelector('.offer-address span')?.textContent?.trim();
    expect(addressText).toBe('Gdynia, ul. Świętojańska 18');
  });

  it('should hide description section when description is null or blank', () => {
    const fixture = TestBed.createComponent(OfferDetailsContent);
    fixture.componentRef.setInput('offer', { ...mockOffer, description: null });
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.description-section')).toBeNull();
    expect(el.textContent).not.toContain('O nieruchomości');

    fixture.componentRef.setInput('offer', { ...mockOffer, description: '   ' });
    fixture.detectChanges();

    expect(el.querySelector('.description-section')).toBeNull();
  });
});
