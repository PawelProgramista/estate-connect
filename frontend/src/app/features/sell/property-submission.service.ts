import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export type PreferredContactMethod = 'PHONE' | 'EMAIL' | 'MEETING';

export interface PropertySubmissionRequest {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  propertyAddress: string;
  area: number;
  numberOfRooms: number;
  preferredContactMethod: PreferredContactMethod;
  message: string;
  contactConsent: boolean;
}

export interface FieldValidationError {
  field: string;
  message: string;
}

export interface ValidationErrorResponse {
  errors?: FieldValidationError[];
}

@Injectable({
  providedIn: 'root',
})
export class PropertySubmissionService {
  private readonly httpClient = inject(HttpClient);
  private readonly endpointUrl = '/api/property-submissions';

  createSubmission(
    requestBody: PropertySubmissionRequest,
  ): Observable<HttpResponse<unknown>> {
    return this.httpClient.post<unknown>(this.endpointUrl, requestBody, {
      observe: 'response',
    });
  }
}