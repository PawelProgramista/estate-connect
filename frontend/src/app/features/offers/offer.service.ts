import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Offer } from './offer.model';

@Injectable({
  providedIn: 'root'
})
export class OfferService {
  private readonly httpClient = inject(HttpClient);
  private readonly offersApiUrl = '/api/offers';

  getAllOffers(): Observable<Offer[]> {
    return this.httpClient.get<Offer[]>(this.offersApiUrl);
  }

  getOfferById(offerId: number): Observable<Offer> {
    return this.httpClient.get<Offer>(`${this.offersApiUrl}/${offerId}`);
  }
}
