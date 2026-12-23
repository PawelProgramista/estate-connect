import { Component, LOCALE_ID, inject, input, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import {
  PropertyTypeOption,
  RoomOption,
  formatFormattedNumber,
  parseFormattedNumber,
} from '../offer-search-form.model';

@Component({
  imports: [
    ReactiveFormsModule,
    MatAutocompleteModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
  ],
  selector: 'app-offer-search-form-sidebar',
  styleUrl: './offer-search-form-sidebar.scss',
  templateUrl: './offer-search-form-sidebar.html',
})
export class OfferSearchFormSidebar {
  private readonly locale = inject(LOCALE_ID);

  readonly form = input.required<FormGroup>();
  readonly availableCities = input<readonly string[]>([]);
  readonly availableDistricts = input<readonly string[]>([]);
  readonly propertyTypeOptions = input.required<readonly PropertyTypeOption[]>();
  readonly roomOptions = input.required<readonly RoomOption[]>();

  readonly submitSearch = output<void>();
  readonly resetSearch = output<void>();

  protected formatNumericControl(
    controlName: 'minPrice' | 'maxPrice' | 'minArea' | 'maxArea',
  ): void {
    const control = this.form().get(controlName);
    if (!control) {
      return;
    }

    const raw = control.value;
    if (raw === null || raw === undefined || String(raw).trim() === '') {
      control.setValue('', { emitEvent: false });
      return;
    }

    const parsed = parseFormattedNumber(raw);
    if (parsed === undefined) {
      return;
    }

    control.setValue(formatFormattedNumber(parsed, this.locale), { emitEvent: false });
  }

  protected isFieldInvalid(controlName: 'minPrice' | 'maxPrice' | 'minArea' | 'maxArea'): boolean {
    const control = this.form().get(controlName);
    return !!control && control.invalid && control.touched;
  }
}
