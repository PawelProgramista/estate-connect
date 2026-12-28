import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AnnouncementBar } from './announcement-bar';

describe('AnnouncementBar', () => {
  let component: AnnouncementBar;
  let fixture: ComponentFixture<AnnouncementBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnnouncementBar],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(AnnouncementBar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and render slogan and link to /contact', () => {
    expect(component).toBeTruthy();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.announcement-bar-slogan')?.textContent?.trim()).toBe(
      'Sprzedaż nieruchomości bez kompromisów',
    );

    const link = el.querySelector('.announcement-bar-link');
    expect(link?.getAttribute('href')).toBe('/contact');
    expect(link?.textContent).toContain('Umów bezpłatną wycenę');
  });
});
