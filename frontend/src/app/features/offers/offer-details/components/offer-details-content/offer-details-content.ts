import { DecimalPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Offer, PROPERTY_TYPE_LABELS, calculatePricePerSqm } from '../../../offer.model';

@Component({
  selector: 'app-offer-details-content',
  imports: [DecimalPipe, MatIconModule],
  templateUrl: './offer-details-content.html',
  styleUrl: './offer-details-content.scss',
})
export class OfferDetailsContent {
  readonly offer = input.required<Offer>();

  protected readonly propertyTypeLabel = computed(
    () => PROPERTY_TYPE_LABELS[this.offer().propertyType] ?? 'Oferta',
  );

  protected readonly pricePerSqm = computed(() => {
    const { price, area } = this.offer();
    return calculatePricePerSqm(price, area);
  });

  protected readonly fullAddress = computed(() =>
    [this.offer().city, this.offer().district, this.offer().street]
      .map((part) => part.trim())
      .filter((part) => part.length > 0)
      .join(', '),
  );
}
