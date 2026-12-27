import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import {
  Offer,
  calculatePricePerSqm,
  formatOfferAddress,
  formatOfferId,
  getPropertyTypeLabel,
} from '../../../offer.model';

@Component({
  selector: 'app-offer-details-content',
  imports: [DecimalPipe, MatIconModule],
  templateUrl: './offer-details-content.html',
  styleUrl: './offer-details-content.scss',
})
export class OfferDetailsContent {
  readonly offer = input.required<Offer>();

  protected readonly formattedId = computed(() => formatOfferId(this.offer().id));

  protected readonly propertyTypeLabel = computed(() =>
    getPropertyTypeLabel(this.offer().propertyType),
  );

  protected readonly pricePerSqm = computed(() => {
    const { price, area } = this.offer();
    return calculatePricePerSqm(price, area);
  });

  protected readonly fullAddress = computed(() =>
    formatOfferAddress(this.offer().city, this.offer().district, this.offer().street),
  );

  protected readonly description = computed(() => this.offer().description?.trim() || null);
}
