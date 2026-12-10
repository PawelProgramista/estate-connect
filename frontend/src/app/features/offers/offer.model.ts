export type OfferStatus = 'ACTIVE' | 'SOLD';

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
  createdAt: string;
}
