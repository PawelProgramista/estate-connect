import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BrandLogo } from './brand-logo';

describe('BrandLogo', () => {
  let component: BrandLogo;
  let fixture: ComponentFixture<BrandLogo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrandLogo],
    }).compileComponents();

    fixture = TestBed.createComponent(BrandLogo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create with default variant', () => {
    expect(component).toBeTruthy();
    expect(component.variant()).toBe('default');

    const logoEl: HTMLElement | null = fixture.nativeElement.querySelector('.brand-logo');
    expect(logoEl).toBeTruthy();
    expect(logoEl?.classList.contains('brand-logo--footer')).toBe(false);
    expect(logoEl?.querySelector('.circle')?.textContent?.trim()).toBe('EC');
    expect(logoEl?.querySelector('.wordmark')?.textContent?.trim()).toBe('ESTATE CONNECT');
    expect(logoEl?.querySelector('.wordmark strong')?.textContent?.trim()).toBe('CONNECT');
  });

  it('should apply footer modifier class when variant is footer', () => {
    fixture.componentRef.setInput('variant', 'footer');
    fixture.detectChanges();

    const logoEl: HTMLElement | null = fixture.nativeElement.querySelector('.brand-logo');
    expect(logoEl?.classList.contains('brand-logo--footer')).toBe(true);
  });
});
