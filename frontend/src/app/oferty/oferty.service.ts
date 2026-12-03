import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Oferta } from './oferta.model';

@Injectable({
  providedIn: 'root'
})
export class OfertyService {
  private readonly httpClient = inject(HttpClient);
  private readonly adresApiOfert = '/api/oferty';

  pobierzWszystkieOferty(): Observable<Oferta[]> {
    return this.httpClient.get<Oferta[]>(this.adresApiOfert);
  }

  pobierzOferte(identyfikatorOferty: number): Observable<Oferta> {
    return this.httpClient.get<Oferta>(`${this.adresApiOfert}/${identyfikatorOferty}`);
  }
}
