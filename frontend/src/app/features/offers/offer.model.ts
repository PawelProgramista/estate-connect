export type OfferStatus = 'ACTIVE' | 'SOLD';
export type PropertyType = 'APARTMENT' | 'HOUSE' | 'STUDIO';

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
