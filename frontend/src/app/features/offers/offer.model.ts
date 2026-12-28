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

export function getPropertyTypeLabel(propertyType: PropertyType): string {
  return PROPERTY_TYPE_LABELS[propertyType] ?? 'Oferta';
}

export function formatOfferAddress(...parts: (string | null | undefined)[]): string {
  return parts
    .map((part) => part?.trim() ?? '')
    .filter((part) => part.length > 0)
    .join(', ');
}

export function formatOfferId(id: number): string {
  return `N-${id}`;
}

export function calculatePricePerSqm(price: number, area: number): number | null {
  return area > 0 ? Math.round(price / area) : null;
}

export interface Offer {
  id: number;
  title: string;
  city: string;
  district: string | null;
  street: string;
  area: number;
  price: number;
  numberOfRooms: number;
  description: string | null;
  status: OfferStatus;
  propertyType: PropertyType;
  imageUrl: string | null;
  createdAt: string;
}

export interface OfferFilters {
  city?: string;
  district?: string;
  propertyType?: PropertyType;
  minPrice?: number;
  maxPrice?: number;
  minArea?: number;
  maxArea?: number;
  minNumberOfRooms?: number;
}
