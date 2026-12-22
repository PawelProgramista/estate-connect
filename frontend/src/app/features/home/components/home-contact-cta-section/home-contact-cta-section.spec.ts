import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomeContactCtaSection } from './home-contact-cta-section';

describe('HomeContactCtaSection', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeContactCtaSection],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render contact call to action', () => {
    const fixture = TestBed.createComponent(HomeContactCtaSection);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('Porozmawiajmy o Twojej nieruchomości.');
  });
});
