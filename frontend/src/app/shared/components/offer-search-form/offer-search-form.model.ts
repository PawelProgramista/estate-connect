import { PropertyType } from '../../../features/offers/offer.model';

export type OfferSearchFormVariant = 'compact' | 'sidebar';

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
