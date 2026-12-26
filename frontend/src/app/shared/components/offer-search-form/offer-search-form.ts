import { Component, computed, effect, inject, input } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl, FormBuilder, ValidationErrors, ValidatorFn } from '@angular/forms';
import { Params, Router } from '@angular/router';
import {
  OfferFilters,
  PROPERTY_TYPES,
  PROPERTY_TYPE_LABELS,
  PropertyType,
} from '../../../features/offers/offer.model';
import { OfferSearchFormCompact } from './offer-search-form-compact/offer-search-form-compact';
import {
  OfferSearchFormGroup,
  OfferSearchFormVariant,
  PriceRange,
  PriceRangeOption,
  PropertyTypeOption,
  RoomOption,
  formatNumericInput,
  parseFormattedNumber,
} from './offer-search-form.model';
import { OfferSearchFormSidebar } from './offer-search-form-sidebar/offer-search-form-sidebar';

export type { OfferSearchFormVariant, PriceRange } from './offer-search-form.model';

function nonNegativeFormattedNumberValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value as string | number | null;
    if (value === null || value === undefined || String(value).trim() === '') {
      return null;
    }
    return parseFormattedNumber(value) !== undefined ? null : { invalidNumber: true };
  };
}

@Component({
  imports: [OfferSearchFormCompact, OfferSearchFormSidebar],
  selector: 'app-offer-search-form',
  styleUrl: './offer-search-form.scss',
  templateUrl: './offer-search-form.html',
})
export class OfferSearchForm {
  private readonly formBuilder = inject(FormBuilder);
  private readonly router = inject(Router);

  readonly variant = input<OfferSearchFormVariant>('sidebar');
  readonly initialFilters = input<OfferFilters | null>(null);
  readonly availableCities = input<readonly string[]>([]);
  readonly availableDistricts = input<readonly string[]>([]);

  protected readonly propertyTypeOptions: readonly PropertyTypeOption[] = [
    { value: '', label: 'Wszystkie' },
    ...PROPERTY_TYPES.map((type) => ({
      value: type,
      label: PROPERTY_TYPE_LABELS[type],
    })),
  ];

  protected readonly priceRangeOptions: readonly PriceRangeOption[] = [
    { range: null, label: 'Dowolny' },
    { range: { maxPrice: 500_000 }, label: 'do 500 000 zł' },
    { range: { minPrice: 500_000, maxPrice: 800_000 }, label: '500 000 – 800 000 zł' },
    { range: { minPrice: 800_000, maxPrice: 1_200_000 }, label: '800 000 – 1 200 000 zł' },
    { range: { minPrice: 1_200_000 }, label: 'powyżej 1 200 000 zł' },
  ];

  protected readonly roomOptions: readonly RoomOption[] = [
    { value: null, label: 'Dowolna' },
    { value: 1, label: '1+' },
    { value: 2, label: '2+' },
    { value: 3, label: '3+' },
    { value: 4, label: '4+' },
  ];

  protected readonly searchForm: OfferSearchFormGroup = this.formBuilder.nonNullable.group({
    city: [''],
    district: [''],
    propertyType: ['' as PropertyType | ''],
    priceRange: [null as PriceRange | null],
    minPrice: ['' as string | number | null, nonNegativeFormattedNumberValidator()],
    maxPrice: ['' as string | number | null, nonNegativeFormattedNumberValidator()],
    minArea: ['' as string | number | null, nonNegativeFormattedNumberValidator()],
    maxArea: ['' as string | number | null, nonNegativeFormattedNumberValidator()],
    minNumberOfRooms: [null as number | null],
  });

  private readonly cityQuery = toSignal(this.searchForm.controls.city.valueChanges, {
    initialValue: this.searchForm.controls.city.value,
  });

  private readonly districtQuery = toSignal(this.searchForm.controls.district.valueChanges, {
    initialValue: this.searchForm.controls.district.value,
  });

  protected readonly filteredCities = computed(() => {
    const query = this.cityQuery().trim().toLocaleLowerCase('pl');
    const cities = this.availableCities();
    if (!query) {
      return cities;
    }
    return cities.filter((city) => city.toLocaleLowerCase('pl').includes(query));
  });

  protected readonly filteredDistricts = computed(() => {
    const query = this.districtQuery().trim().toLocaleLowerCase('pl');
    const districts = this.availableDistricts();
    if (!query) {
      return districts;
    }
    return districts.filter((district) => district.toLocaleLowerCase('pl').includes(query));
  });

  constructor() {
    this.searchForm.controls.priceRange.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((range) => {
        this.searchForm.patchValue(
          {
            minPrice: range?.minPrice != null ? formatNumericInput(range.minPrice) : '',
            maxPrice: range?.maxPrice != null ? formatNumericInput(range.maxPrice) : '',
          },
          { emitEvent: false },
        );
      });

    effect(() => {
      const filters = this.initialFilters();
      if (!filters) {
        return;
      }

      const matchedPriceRange = this.findMatchingPriceRange(filters.minPrice, filters.maxPrice);

      this.searchForm.patchValue(
        {
          propertyType: filters.propertyType ?? '',
          priceRange: matchedPriceRange,
          minPrice: filters.minPrice != null ? formatNumericInput(filters.minPrice) : '',
          maxPrice: filters.maxPrice != null ? formatNumericInput(filters.maxPrice) : '',
          minArea: filters.minArea != null ? formatNumericInput(filters.minArea) : '',
          maxArea: filters.maxArea != null ? formatNumericInput(filters.maxArea) : '',
          minNumberOfRooms: filters.minNumberOfRooms ?? null,
        },
        { emitEvent: false },
      );
      this.searchForm.controls.city.setValue(filters.city ?? '');
      this.searchForm.controls.district.setValue(filters.district ?? '');
    });
  }

  private findMatchingPriceRange(minPrice?: number, maxPrice?: number): PriceRange | null {
    if (minPrice === undefined && maxPrice === undefined) {
      return null;
    }
    return (
      this.priceRangeOptions.find(
        (option) =>
          option.range !== null &&
          option.range.minPrice === minPrice &&
          option.range.maxPrice === maxPrice,
      )?.range ?? null
    );
  }

  protected onSearch(): void {
    if (this.searchForm.invalid) {
      this.searchForm.markAllAsTouched();
      return;
    }

    const { city, district, propertyType, minPrice, maxPrice, minArea, maxArea, minNumberOfRooms } =
      this.searchForm.getRawValue();
    const queryParams: Params = {};

    const trimmedCity = city.trim();
    if (trimmedCity) {
      queryParams['city'] = trimmedCity;
    }

    const trimmedDistrict = district.trim();
    if (trimmedDistrict) {
      queryParams['district'] = trimmedDistrict;
    }

    if (propertyType) {
      queryParams['propertyType'] = propertyType;
    }

    const parsedMinPrice = parseFormattedNumber(minPrice);
    if (parsedMinPrice !== undefined) {
      queryParams['minPrice'] = parsedMinPrice;
    }

    const parsedMaxPrice = parseFormattedNumber(maxPrice);
    if (parsedMaxPrice !== undefined) {
      queryParams['maxPrice'] = parsedMaxPrice;
    }

    const parsedMinArea = parseFormattedNumber(minArea);
    if (parsedMinArea !== undefined) {
      queryParams['minArea'] = parsedMinArea;
    }

    const parsedMaxArea = parseFormattedNumber(maxArea);
    if (parsedMaxArea !== undefined) {
      queryParams['maxArea'] = parsedMaxArea;
    }

    if (minNumberOfRooms !== null) {
      queryParams['minNumberOfRooms'] = minNumberOfRooms;
    }

    void this.router.navigate(['/offers'], { queryParams });
  }

  protected onReset(): void {
    this.searchForm.reset();
    void this.router.navigate(['/offers']);
  }
}
