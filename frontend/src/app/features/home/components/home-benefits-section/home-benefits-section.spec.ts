import { TestBed } from '@angular/core/testing';
import { HomeBenefitsSection } from './home-benefits-section';

describe('HomeBenefitsSection', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeBenefitsSection],
    }).compileComponents();
  });

  it('should render all 4 service benefits', () => {
    const fixture = TestBed.createComponent(HomeBenefitsSection);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelectorAll('.benefit-card').length).toBe(4);
  });
});
