export type OfferStatus = 'ACTIVE' | 'SOLD';

export const PROPERTY_TYPES = ['APARTMENT', 'HOUSE', 'STUDIO'] as const;
export type PropertyType = (typeof PROPERTY_TYPES)[number];

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  APARTMENT: 'Mieszkanie',
  HOUSE: 'Dom',
  STUDIO: 'Kawalerka',
};

export function isPropertyType(value: string): value is PropertyType {
  return PROPERTY_TYPES.includes(value as PropertyType);
}

export function calculatePricePerSqm(price: number, area: number): number | null {
  return area > 0 ? Math.round(price / area) : null;
}

export interface Offer {
  id: number;
  title: string;
  city: string;
  district: string;
  street: string;
  area: number;
  price: number;
  numberOfRooms: number;
  description: string;
  status: OfferStatus;
  propertyType: PropertyType;
  imageUrl: string | null;
  createdAt: string;
}

export interface OfferFilters {
  city?: string;
  propertyType?: PropertyType;
  minPrice?: number;
  maxPrice?: number;
  minNumberOfRooms?: number;
}
