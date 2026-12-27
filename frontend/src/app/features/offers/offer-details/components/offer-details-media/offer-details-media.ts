import { Component, computed, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { Offer, PROPERTY_TYPE_LABELS } from '../../../offer.model';

@Component({
  selector: 'app-offer-details-media',
  imports: [MatIconModule],
  templateUrl: './offer-details-media.html',
  styleUrl: './offer-details-media.scss',
})
export class OfferDetailsMedia {
  readonly offer = input.required<Offer>();

  protected readonly imageUrl = computed(() => this.offer().imageUrl?.trim() || null);

  protected readonly propertyTypeLabel = computed(
    () => PROPERTY_TYPE_LABELS[this.offer().propertyType] ?? 'Oferta',
  );

  protected readonly isSold = computed(() => this.offer().status === 'SOLD');
}
