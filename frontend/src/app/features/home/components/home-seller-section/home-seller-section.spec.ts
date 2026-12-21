import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomeSellerSection } from './home-seller-section';

describe('HomeSellerSection', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeSellerSection],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render seller steps', () => {
    const fixture = TestBed.createComponent(HomeSellerSection);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelectorAll('.seller-steps li').length).toBe(3);
  });
});
