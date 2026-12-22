import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';
import { OfferCard } from '../../../../shared/components/offer-card/offer-card';
import { Offer } from '../../../offers/offer.model';

@Component({
  selector: 'app-home-featured-section',
  imports: [RouterLink, MatIconModule, MatProgressSpinnerModule, OfferCard],
  templateUrl: './home-featured-section.html',
  styleUrl: './home-featured-section.scss',
})
export class HomeFeaturedSection {
  readonly offers = input<readonly Offer[]>([]);
  readonly isLoading = input<boolean>(false);
  readonly hasError = input<boolean>(false);
}
