import { TestBed } from '@angular/core/testing';
import { HomeTrustStrip } from './home-trust-strip';

describe('HomeTrustStrip', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeTrustStrip],
    }).compileComponents();
  });

  it('should render all 4 trust metrics', () => {
    const fixture = TestBed.createComponent(HomeTrustStrip);
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelectorAll('.trust-item').length).toBe(4);
  });
});
