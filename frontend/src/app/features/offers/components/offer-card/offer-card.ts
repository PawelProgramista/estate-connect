import { DecimalPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Offer } from '../../offer.model';

@Component({
  selector: 'app-offer-card',
  imports: [MatCardModule, MatIconModule, DecimalPipe],
  templateUrl: './offer-card.html',
  styleUrl: './offer-card.scss',
})
export class OfferCard {
  readonly offer = input.required<Offer>();
}
