import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { PropertyType } from '../../../../features/offers/offer.model';
import { OfferSearchFormGroup, PriceRange } from '../offer-search-form.model';
import { OfferSearchFormSidebar } from './offer-search-form-sidebar';

describe('OfferSearchFormSidebar', () => {
  let component: OfferSearchFormSidebar;
  let fixture: ComponentFixture<OfferSearchFormSidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfferSearchFormSidebar],
    }).compileComponents();

    const fb = TestBed.inject(FormBuilder);
    const form: OfferSearchFormGroup = fb.nonNullable.group({
      city: [''],
      district: [''],
      propertyType: ['' as PropertyType | ''],
      priceRange: [null as PriceRange | null],
      minPrice: ['' as string | number | null],
      maxPrice: ['' as string | number | null],
      minArea: ['' as string | number | null],
      maxArea: ['' as string | number | null],
      minNumberOfRooms: [null as number | null],
    });

    fixture = TestBed.createComponent(OfferSearchFormSidebar);
    fixture.componentRef.setInput('form', form);
    fixture.componentRef.setInput('availableCities', ['Warszawa', 'Kraków']);
    fixture.componentRef.setInput('availableDistricts', ['Mokotów', 'Ochota']);
    fixture.componentRef.setInput('propertyTypeOptions', [
      { value: '', label: 'Wszystkie' },
      { value: 'APARTMENT', label: 'Mieszkanie' },
    ]);
    fixture.componentRef.setInput('roomOptions', [
      { value: null, label: 'Dowolna' },
      { value: 2, label: '2+' },
    ]);

    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create and emit submitSearch and resetSearch', () => {
    let submitted = false;
    let reset = false;
    component.submitSearch.subscribe(() => (submitted = true));
    component.resetSearch.subscribe(() => (reset = true));

    const el: HTMLElement = fixture.nativeElement;
    el.querySelector<HTMLButtonElement>('.clear-button')!.click();
    el.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();

    expect(component).toBeTruthy();
    expect(reset).toBe(true);
    expect(submitted).toBe(true);
  });
});
