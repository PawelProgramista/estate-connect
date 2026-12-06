import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroupDirective,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

export type PreferredContact = 'phone' | 'email' | 'meeting';

function requiredTrimmed(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (typeof value !== 'string' || value.trim().length === 0) {
    return { required: true };
  }
  return null;
}

function phoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const raw = (control.value ?? '').toString().trim();
    if (!raw) {
      return null;
    }
    const normalized = raw.replace(/[\s()-]/g, '');
    return /^\+?\d{9,15}$/.test(normalized) ? null : { invalidPhone: true };
  };
}

function greaterThanZeroValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value === null || value === '' || value === undefined) {
      return null;
    }
    const num = Number(value);
    return !Number.isNaN(num) && num > 0 ? null : { notPositive: true };
  };
}

function positiveIntegerValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value === null || value === '' || value === undefined) {
      return null;
    }
    const num = Number(value);
    return Number.isInteger(num) && num > 0 ? null : { invalidRooms: true };
  };
}

@Component({
  selector: 'app-seller-contact-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatCheckboxModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatSnackBarModule,
  ],
  templateUrl: './seller-contact-form.html',
  styleUrl: './seller-contact-form.scss',
})
export class SellerContactForm {
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);

  readonly contactOptions: { value: PreferredContact; label: string }[] = [
    { value: 'phone', label: 'Telefon' },
    { value: 'email', label: 'E-mail' },
    { value: 'meeting', label: 'Spotkanie' },
  ];

  readonly contactForm = this.fb.group({
    fullName: ['', [Validators.required, requiredTrimmed, Validators.minLength(2)]],
    phone: ['', [Validators.required, requiredTrimmed, phoneValidator()]],
    email: [
      '',
      [
        Validators.required,
        requiredTrimmed,
        Validators.email,
        Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/),
      ],
    ],
    city: ['', [Validators.required, requiredTrimmed]],
    propertyAddress: ['', [Validators.required, requiredTrimmed]],
    area: [null as number | null, [Validators.required, greaterThanZeroValidator()]],
    rooms: [null as number | null, [Validators.required, positiveIntegerValidator()]],
    preferredContact: [null as PreferredContact | null, [Validators.required]],
    message: ['', [Validators.maxLength(1000)]],
    consent: [false, [Validators.requiredTrue]],
  });

  onSubmit(formDirective: FormGroupDirective): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    // TODO: Podłączyć wysyłkę do backendu w osobnym zadaniu
    const payload = this.contactForm.getRawValue();
    console.log('Zgłoszenie sprzedającego:', payload);

    this.snackBar.open(
      'Dziękujemy! Twoje zgłoszenie zostało wysłane. Skontaktujemy się wkrótce.',
      'Zamknij',
      {
        duration: 5000,
        horizontalPosition: 'end',
        verticalPosition: 'bottom',
      },
    );

    formDirective.resetForm({
      fullName: '',
      phone: '',
      email: '',
      city: '',
      propertyAddress: '',
      area: null,
      rooms: null,
      preferredContact: null,
      message: '',
      consent: false,
    });
  }
}