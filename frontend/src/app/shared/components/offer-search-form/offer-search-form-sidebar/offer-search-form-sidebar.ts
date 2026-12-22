import { Component, input, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { PropertyTypeOption, RoomOption } from '../offer-search-form.model';

@Component({
  imports: [ReactiveFormsModule, MatAutocompleteModule, MatButtonModule, MatIconModule],
  selector: 'app-offer-search-form-sidebar',
  styleUrl: './offer-search-form-sidebar.scss',
  templateUrl: './offer-search-form-sidebar.html',
})
export class OfferSearchFormSidebar {
  readonly form = input.required<FormGroup>();
  readonly availableCities = input<readonly string[]>([]);
  readonly availableDistricts = input<readonly string[]>([]);
  readonly propertyTypeOptions = input.required<readonly PropertyTypeOption[]>();
  readonly roomOptions = input.required<readonly RoomOption[]>();

  readonly submitSearch = output<void>();
  readonly resetSearch = output<void>();
}
