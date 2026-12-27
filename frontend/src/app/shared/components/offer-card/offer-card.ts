import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import {
  Offer,
  calculatePricePerSqm,
  formatOfferAddress,
  formatOfferId,
  getPropertyTypeLabel,
} from '../../../features/offers/offer.model';

@Component({
  selector: 'app-offer-card',
  imports: [MatCardModule, MatButtonModule, MatIconModule, DecimalPipe, RouterLink],
  templateUrl: './offer-card.html',
  styleUrl: './offer-card.scss',
})
export class OfferCard {
  private readonly router = inject(Router, { optional: true });

  readonly offer = input.required<Offer>();

  protected readonly formattedId = computed(() => formatOfferId(this.offer().id));

  protected readonly propertyTypeLabel = computed(() =>
    getPropertyTypeLabel(this.offer().propertyType),
  );

  protected readonly locationLabel = computed(() =>
    formatOfferAddress(this.offer().city, this.offer().district),
  );

  protected readonly pricePerSqm = computed(() => {
    const { price, area } = this.offer();
    return calculatePricePerSqm(price, area);
  });

  protected onViewDetails(): void {
    void this.router?.navigate(['/offers', this.offer().id]);
  }
}
