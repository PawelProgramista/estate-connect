import { Component, computed, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Offer, formatOfferAddress } from '../../../offer.model';

@Component({
  selector: 'app-offer-details-location',
  imports: [MatCardModule, MatIconModule],
  templateUrl: './offer-details-location.html',
  styleUrl: './offer-details-location.scss',
})
export class OfferDetailsLocation {
  readonly offer = input.required<Offer>();

  protected readonly cityDistrict = computed(() =>
    formatOfferAddress(this.offer().city, this.offer().district),
  );
}
