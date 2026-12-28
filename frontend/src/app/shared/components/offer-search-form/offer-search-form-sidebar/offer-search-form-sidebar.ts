import { Component, input, output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import {
  NumericFilterField,
  OfferSearchFormGroup,
  PropertyTypeOption,
  RoomOption,
  formatNumericInput,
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
  readonly form = input.required<OfferSearchFormGroup>();
  readonly availableCities = input<readonly string[]>([]);
  readonly availableDistricts = input<readonly string[]>([]);
  readonly propertyTypeOptions = input.required<readonly PropertyTypeOption[]>();
  readonly roomOptions = input.required<readonly RoomOption[]>();

  readonly submitSearch = output<void>();
  readonly resetSearch = output<void>();

  protected formatNumericControl(controlName: NumericFilterField): void {
    const control = this.form().controls[controlName];
    const raw = control.value;
    if (raw === null || raw === undefined || String(raw).trim() === '') {
      control.setValue('', { emitEvent: false });
      return;
    }

    const parsed = parseFormattedNumber(raw);
    if (parsed === undefined) {
      return;
    }

    control.setValue(formatNumericInput(parsed), { emitEvent: false });
  }

  protected isFieldInvalid(controlName: NumericFilterField): boolean {
    const control = this.form().controls[controlName];
    return control.invalid && control.touched;
  }
}
