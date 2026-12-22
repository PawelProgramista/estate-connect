import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { Offer } from '../../../offers/offer.model';
import { OfferSearchForm } from '../../../../shared/components/offer-search-form/offer-search-form';

@Component({
  selector: 'app-home-hero-section',
  imports: [DecimalPipe, RouterLink, MatButtonModule, MatIconModule, OfferSearchForm],
  templateUrl: './home-hero-section.html',
  styleUrl: './home-hero-section.scss',
})
export class HomeHeroSection {
  readonly heroOffer = input<Offer | null>(null);
  readonly availableCities = input<readonly string[]>([]);
}
