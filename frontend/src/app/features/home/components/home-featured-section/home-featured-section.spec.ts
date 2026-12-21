import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomeFeaturedSection } from './home-featured-section';

describe('HomeFeaturedSection', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeFeaturedSection],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render empty state when there are no offers', () => {
    const fixture = TestBed.createComponent(HomeFeaturedSection);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('Aktualnie brak aktywnych ofert do wyświetlenia.');
  });
});
