import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Offer, OfferFilters } from './offer.model';

@Injectable({
  providedIn: 'root',
})
export class OfferService {
  private readonly httpClient = inject(HttpClient);
  private readonly offersApiUrl = '/api/offers';

  getAllOffers(filters?: OfferFilters): Observable<Offer[]> {
    let params = new HttpParams();

    const city = filters?.city?.trim();
    if (city) {
      params = params.set('city', city);
    }

    const district = filters?.district?.trim();
    if (district) {
      params = params.set('district', district);
    }

    if (filters?.propertyType) {
      params = params.set('propertyType', filters.propertyType);
    }

    if (filters?.minPrice !== undefined && Number.isFinite(filters.minPrice)) {
      params = params.set('minPrice', String(filters.minPrice));
    }

    if (filters?.maxPrice !== undefined && Number.isFinite(filters.maxPrice)) {
      params = params.set('maxPrice', String(filters.maxPrice));
    }

    if (filters?.minArea !== undefined && Number.isFinite(filters.minArea)) {
      params = params.set('minArea', String(filters.minArea));
    }

    if (filters?.maxArea !== undefined && Number.isFinite(filters.maxArea)) {
      params = params.set('maxArea', String(filters.maxArea));
    }

    if (
      filters?.minNumberOfRooms !== undefined &&
      Number.isInteger(filters.minNumberOfRooms) &&
      filters.minNumberOfRooms > 0
    ) {
      params = params.set('minNumberOfRooms', String(filters.minNumberOfRooms));
    }

    return this.httpClient.get<Offer[]>(this.offersApiUrl, { params });
  }

  getOfferById(offerId: number): Observable<Offer> {
    return this.httpClient.get<Offer>(`${this.offersApiUrl}/${offerId}`);
  }
}
