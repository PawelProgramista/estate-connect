import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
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
import { finalize } from 'rxjs';
import {
  PreferredContactMethod,
  PropertySubmissionRequest,
  PropertySubmissionService,
  ValidationErrorResponse,
} from '../property-submission.service';

function requiredTrimmed(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (typeof value !== 'string' || value.trim().length === 0) {
    return { required: true };
  }
  return null;
}

function phoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const rawValue = (control.value ?? '').toString().trim();
    if (!rawValue) {
      return null;
    }
    const normalizedPhone = rawValue.replace(/[\s()-]/g, '');
    return /^\+?\d{9,15}$/.test(normalizedPhone) ? null : { invalidPhone: true };
  };
}

function greaterThanZeroValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value === null || value === '' || value === undefined) {
      return null;
    }
    const numericValue = Number(value);
    return !Number.isNaN(numericValue) && numericValue > 0 ? null : { notPositive: true };
  };
}

function positiveIntegerValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value === null || value === '' || value === undefined) {
      return null;
    }
    const numericValue = Number(value);
    return Number.isInteger(numericValue) && numericValue > 0 ? null : { invalidRooms: true };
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
  private readonly formBuilder = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);
  private readonly propertySubmissionService = inject(PropertySubmissionService);

  readonly isSubmitting = signal(false);

  readonly contactOptions: { value: PreferredContactMethod; label: string }[] = [
    { value: 'PHONE', label: 'Telefon' },
    { value: 'EMAIL', label: 'E-mail' },
    { value: 'MEETING', label: 'Spotkanie' },
  ];

  readonly contactForm = this.formBuilder.group({
    fullName: ['', [requiredTrimmed, Validators.minLength(2)]],
    phone: ['', [requiredTrimmed, phoneValidator()]],
    email: [
      '',
      [
        requiredTrimmed,
        Validators.email,
        Validators.pattern(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/),
      ],
    ],
    city: ['', [requiredTrimmed]],
    propertyAddress: ['', [requiredTrimmed]],
    area: [null as number | null, [Validators.required, greaterThanZeroValidator()]],
    numberOfRooms: [null as number | null, [Validators.required, positiveIntegerValidator()]],
    preferredContactMethod: [null as PreferredContactMethod | null, [Validators.required]],
    message: ['', [Validators.maxLength(1000)]],
    contactConsent: [false, [Validators.requiredTrue]],
  });

  onSubmit(formDirective: FormGroupDirective): void {
    if (this.isSubmitting()) {
      return;
    }

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const rawValue = this.contactForm.getRawValue();
    if (
      rawValue.area === null ||
      rawValue.numberOfRooms === null ||
      rawValue.preferredContactMethod === null
    ) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const requestBody: PropertySubmissionRequest = {
      fullName: rawValue.fullName ?? '',
      phone: (rawValue.phone ?? '').trim().replace(/[()-]/g, ''),
      email: rawValue.email ?? '',
      city: rawValue.city ?? '',
      propertyAddress: rawValue.propertyAddress ?? '',
      area: Number(rawValue.area),
      numberOfRooms: Number(rawValue.numberOfRooms),
      preferredContactMethod: rawValue.preferredContactMethod,
      message: rawValue.message ?? '',
      contactConsent: Boolean(rawValue.contactConsent),
    };

    this.isSubmitting.set(true);

    this.propertySubmissionService
      .createSubmission(requestBody)
      .pipe(finalize(() => this.isSubmitting.set(false)))
      .subscribe({
        next: (response) => {
          if (response.status === 201) {
            this.showSuccessMessage();
            this.resetForm(formDirective);
            return;
          }

          this.showErrorMessage();
        },
        error: (error: unknown) => {
          if (error instanceof HttpErrorResponse && error.status === 400) {
            const hasFieldErrors = this.applyValidationErrors(error.error);
            if (!hasFieldErrors) {
              this.showErrorMessage();
            }
            return;
          }

          this.showErrorMessage();
        },
      });
  }

  private applyValidationErrors(errorBody: unknown): boolean {
    const responseBody = errorBody as ValidationErrorResponse | null;
    const fieldErrors = responseBody?.errors;

    if (!Array.isArray(fieldErrors) || fieldErrors.length === 0) {
      return false;
    }

    let appliedAnyError = false;

    for (const fieldError of fieldErrors) {
      const control = this.contactForm.get(fieldError.field);
      if (control && fieldError.message) {
        control.setErrors({
          ...(control.errors ?? {}),
          serverError: fieldError.message,
        });
        control.markAsTouched();
        appliedAnyError = true;
      }
    }

    return appliedAnyError;
  }

  private showSuccessMessage(): void {
    this.snackBar.open(
      'Dziękujemy! Twoje zgłoszenie zostało wysłane. Skontaktujemy się wkrótce.',
      'Zamknij',
      {
        duration: 5000,
        horizontalPosition: 'end',
        verticalPosition: 'bottom',
      },
    );
  }

  private showErrorMessage(): void {
    this.snackBar.open(
      'Nie udało się wysłać zgłoszenia. Spróbuj ponownie później.',
      'Zamknij',
      {
        duration: 5000,
        horizontalPosition: 'end',
        verticalPosition: 'bottom',
      },
    );
  }

  private resetForm(formDirective: FormGroupDirective): void {
    formDirective.resetForm({
      fullName: '',
      phone: '',
      email: '',
      city: '',
      propertyAddress: '',
      area: null,
      numberOfRooms: null,
      preferredContactMethod: null,
      message: '',
      contactConsent: false,
    });
  }
}