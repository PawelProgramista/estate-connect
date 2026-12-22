import { Component, input, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { PriceRangeOption, PropertyTypeOption, RoomOption } from '../offer-search-form.model';

@Component({
  imports: [ReactiveFormsModule, MatButtonModule, MatIconModule],
  selector: 'app-offer-search-form-compact',
  styleUrl: './offer-search-form-compact.scss',
  templateUrl: './offer-search-form-compact.html',
})
export class OfferSearchFormCompact {
  readonly form = input.required<FormGroup>();
  readonly availableCities = input<readonly string[]>([]);
  readonly propertyTypeOptions = input.required<readonly PropertyTypeOption[]>();
  readonly priceRangeOptions = input.required<readonly PriceRangeOption[]>();
  readonly roomOptions = input.required<readonly RoomOption[]>();

  readonly submitSearch = output<void>();
}
