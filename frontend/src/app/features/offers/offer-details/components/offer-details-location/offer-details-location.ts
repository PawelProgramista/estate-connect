import { Component, computed, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Offer } from '../../../offer.model';

@Component({
  selector: 'app-offer-details-location',
  imports: [MatCardModule, MatIconModule],
  templateUrl: './offer-details-location.html',
  styleUrl: './offer-details-location.scss',
})
export class OfferDetailsLocation {
  readonly offer = input.required<Offer>();

  protected readonly cityDistrict = computed(() =>
    [this.offer().city, this.offer().district]
      .map((part) => part.trim())
      .filter((part) => part.length > 0)
      .join(', '),
  );
}
