import { Component, input, output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelect, MatSelectModule } from '@angular/material/select';
import {
  OfferSearchFormGroup,
  PriceRangeOption,
  PropertyTypeOption,
  RoomOption,
} from '../offer-search-form.model';

@Component({
  imports: [
    ReactiveFormsModule,
    MatAutocompleteModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
  ],
  selector: 'app-offer-search-form-compact',
  styleUrl: './offer-search-form-compact.scss',
  templateUrl: './offer-search-form-compact.html',
})
export class OfferSearchFormCompact {
  readonly form = input.required<OfferSearchFormGroup>();
  readonly availableCities = input<readonly string[]>([]);
  readonly propertyTypeOptions = input.required<readonly PropertyTypeOption[]>();
  readonly priceRangeOptions = input.required<readonly PriceRangeOption[]>();
  readonly roomOptions = input.required<readonly RoomOption[]>();

  readonly submitSearch = output<void>();

  protected openSelect(select: MatSelect, event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (
      (target === event.currentTarget || target.classList.contains('search-field-label')) &&
      !select.panelOpen
    ) {
      select.open();
    }
  }
}
