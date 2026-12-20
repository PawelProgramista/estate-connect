import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { Offer, PropertyType } from '../../offer.model';

const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  APARTMENT: 'Mieszkanie',
  HOUSE: 'Dom',
  STUDIO: 'Kawalerka',
};

@Component({
  selector: 'app-offer-card',
  imports: [MatCardModule, MatButtonModule, MatIconModule, DecimalPipe],
  templateUrl: './offer-card.html',
  styleUrl: './offer-card.scss',
})
export class OfferCard {
  private readonly router = inject(Router, { optional: true });

  readonly offer = input.required<Offer>();

  protected readonly propertyTypeLabel = computed(
    () => PROPERTY_TYPE_LABELS[this.offer().propertyType] ?? 'Oferta',
  );

  protected readonly pricePerSqm = computed(() => {
    const { price, area } = this.offer();
    return area > 0 ? Math.round(price / area) : null;
  });

  protected onViewDetails(): void {
    void this.router?.navigate(['/offers']);
  }
}
