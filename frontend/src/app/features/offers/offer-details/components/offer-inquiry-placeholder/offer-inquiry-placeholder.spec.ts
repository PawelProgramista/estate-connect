import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { OfferInquiryPlaceholder } from './offer-inquiry-placeholder';

describe('OfferInquiryPlaceholder', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfferInquiryPlaceholder],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render inquiry placeholder with offer reference and contact link', () => {
    const fixture = TestBed.createComponent(OfferInquiryPlaceholder);
    fixture.componentRef.setInput('offerId', 12);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('N-12');
    expect(el.querySelector('.inquiry-slot')).toBeTruthy();
    expect(el.querySelector('a[href="/contact"]')).toBeTruthy();
  });
});
