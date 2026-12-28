import { Component, computed, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { formatOfferId } from '../../../offer.model';

@Component({
  selector: 'app-offer-inquiry-placeholder',
  imports: [RouterLink, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './offer-inquiry-placeholder.html',
  styleUrl: './offer-inquiry-placeholder.scss',
})
export class OfferInquiryPlaceholder {
  readonly offerId = input.required<number>();

  protected readonly formattedId = computed(() => formatOfferId(this.offerId()));
}
