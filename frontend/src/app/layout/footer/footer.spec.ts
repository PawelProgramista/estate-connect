import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Footer } from './footer';

describe('Footer', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footer],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(Footer);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should link existing routes and leave missing routes empty', () => {
    const fixture = TestBed.createComponent(Footer);
    fixture.detectChanges();

    const footerEl: HTMLElement = fixture.nativeElement;
    const links = Array.from(footerEl.querySelectorAll('a.footer-link')).map(
      (el) => ({
        text: el.textContent?.trim(),
        href: el.getAttribute('href'),
      }),
    );

    expect(links).toEqual([
      { text: 'Instagram', href: '' },
      { text: 'Facebook', href: '' },
      { text: 'LinkedIn', href: '' },
      { text: 'Oferty', href: '/offers' },
      { text: 'Sprzedaj nieruchomość', href: '/sell' },
      { text: 'O nas', href: '/about' },
      { text: 'Kontakt', href: '/contact' },
      { text: 'Polityka prywatności', href: '' },
      { text: 'Polityka cookies', href: '' },
    ]);
  });

  it('should render contact details and bottom bar', () => {
    const fixture = TestBed.createComponent(Footer);
    fixture.detectChanges();

    const footerEl: HTMLElement = fixture.nativeElement;
    expect(footerEl.textContent).toContain('+48 12 345 67 89');
    expect(footerEl.textContent).toContain('info@estateconnect.pl');
    expect(footerEl.textContent).toContain('© 2026 Estate Connect. Wszelkie prawa zastrzeżone.');
  });
});
