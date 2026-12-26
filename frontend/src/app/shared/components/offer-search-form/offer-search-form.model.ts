import { FormControl, FormGroup } from '@angular/forms';
import { PropertyType } from '../../../features/offers/offer.model';

export type OfferSearchFormVariant = 'compact' | 'sidebar';

export type NumericFilterField = 'minPrice' | 'maxPrice' | 'minArea' | 'maxArea';

export interface OfferSearchFormControls {
  city: FormControl<string>;
  district: FormControl<string>;
  propertyType: FormControl<PropertyType | ''>;
  priceRange: FormControl<PriceRange | null>;
  minPrice: FormControl<string | number | null>;
  maxPrice: FormControl<string | number | null>;
  minArea: FormControl<string | number | null>;
  maxArea: FormControl<string | number | null>;
  minNumberOfRooms: FormControl<number | null>;
}

export type OfferSearchFormGroup = FormGroup<OfferSearchFormControls>;

export interface PropertyTypeOption {
  readonly value: PropertyType | '';
  readonly label: string;
}

export interface PriceRange {
  readonly minPrice?: number;
  readonly maxPrice?: number;
}

export interface PriceRangeOption {
  readonly range: PriceRange | null;
  readonly label: string;
}

export interface RoomOption {
  readonly value: number | null;
  readonly label: string;
}

const numberFormatters = new Map<string, Intl.NumberFormat>();

function getNumberFormatter(locale: string): Intl.NumberFormat {
  let formatter = numberFormatters.get(locale);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
    numberFormatters.set(locale, formatter);
  }
  return formatter;
}

export function parseFormattedNumber(value: string | number | null): number | undefined {
  if (value === null || value === undefined) {
    return undefined;
  }
  if (typeof value === 'number') {
    return Number.isFinite(value) && value >= 0 ? value : undefined;
  }
  const normalized = value.replace(/\s+/g, '').replace(',', '.');
  if (normalized === '') {
    return undefined;
  }
  const parsed = Number(normalized);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

export function formatNumericInput(value: number, locale = 'pl'): string {
  return getNumberFormatter(locale).format(value);
}
