import { Component, inject, input } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Params, Router } from '@angular/router';
import {
  PROPERTY_TYPES,
  PROPERTY_TYPE_LABELS,
  PropertyType,
} from '../../../offers/offer.model';

interface PropertyTypeOption {
  readonly value: PropertyType | '';
  readonly label: string;
}

export interface PriceRange {
  readonly minPrice?: number;
  readonly maxPrice?: number;
}

interface PriceRangeOption {
  readonly range: PriceRange | null;
  readonly label: string;
}

interface RoomOption {
  readonly value: number | null;
  readonly label: string;
}

@Component({
  selector: 'app-home-search-form',
  imports: [ReactiveFormsModule, MatButtonModule, MatIconModule],
  templateUrl: './home-search-form.html',
  styleUrl: './home-search-form.scss',
})
export class HomeSearchForm {
  private readonly formBuilder = inject(FormBuilder);
  private readonly router = inject(Router);

  readonly availableCities = input<readonly string[]>([]);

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

  protected readonly searchForm = this.formBuilder.nonNullable.group({
    city: [''],
    propertyType: ['' as PropertyType | ''],
    priceRange: [null as PriceRange | null],
    minNumberOfRooms: [null as number | null],
  });

  protected onSearch(): void {
    const { city, propertyType, priceRange, minNumberOfRooms } = this.searchForm.getRawValue();
    const queryParams: Params = {};

    const trimmedCity = city.trim();
    if (trimmedCity) {
      queryParams['city'] = trimmedCity;
    }

    if (propertyType) {
      queryParams['propertyType'] = propertyType;
    }

    if (priceRange?.minPrice !== undefined) {
      queryParams['minPrice'] = priceRange.minPrice;
    }

    if (priceRange?.maxPrice !== undefined) {
      queryParams['maxPrice'] = priceRange.maxPrice;
    }

    if (minNumberOfRooms !== null) {
      queryParams['minNumberOfRooms'] = minNumberOfRooms;
    }

    void this.router.navigate(['/offers'], { queryParams });
  }
}
