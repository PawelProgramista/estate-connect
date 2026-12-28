import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EMPTY, Subject, catchError, combineLatest, startWith, switchMap } from 'rxjs';
import { Offer, formatOfferId } from '../offer.model';
import { OfferService } from '../offer.service';
import { OfferDetailsContent } from './components/offer-details-content/offer-details-content';
import { OfferDetailsLocation } from './components/offer-details-location/offer-details-location';
import { OfferDetailsMedia } from './components/offer-details-media/offer-details-media';
import { OfferInquiryPlaceholder } from './components/offer-inquiry-placeholder/offer-inquiry-placeholder';

type OfferDetailsErrorKind = 'not-found' | 'error';

@Component({
  selector: 'app-offer-details',
  imports: [
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    OfferDetailsMedia,
    OfferDetailsContent,
    OfferDetailsLocation,
    OfferInquiryPlaceholder,
  ],
  templateUrl: './offer-details.html',
  styleUrl: './offer-details.scss',
})
export class OfferDetailsPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly offerService = inject(OfferService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly retryTrigger = new Subject<void>();

  protected readonly offer = signal<Offer | null>(null);
  protected readonly formattedId = computed(() => {
    const currentOffer = this.offer();
    return currentOffer ? formatOfferId(currentOffer.id) : '';
  });
  protected readonly isLoading = signal(true);
  protected readonly errorKind = signal<OfferDetailsErrorKind | null>(null);

  ngOnInit(): void {
    combineLatest([this.route.paramMap, this.retryTrigger.pipe(startWith(undefined))])
      .pipe(
        switchMap(([params]) => {
          const offerId = this.parseOfferId(params.get('id'));
          if (offerId === null) {
            this.offer.set(null);
            this.errorKind.set('not-found');
            this.isLoading.set(false);
            return EMPTY;
          }

          this.isLoading.set(true);
          this.errorKind.set(null);
          this.offer.set(null);

          return this.offerService.getOfferById(offerId).pipe(
            catchError((error: unknown) => {
              this.offer.set(null);
              this.errorKind.set(
                error instanceof HttpErrorResponse && error.status === 404 ? 'not-found' : 'error',
              );
              this.isLoading.set(false);
              return EMPTY;
            }),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((offer) => {
        this.offer.set(offer);
        this.isLoading.set(false);
      });
  }

  protected onRetry(): void {
    this.retryTrigger.next();
  }

  private parseOfferId(rawId: string | null): number | null {
    if (rawId === null || !/^\d+$/.test(rawId.trim())) {
      return null;
    }

    const parsed = Number(rawId);
    return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
  }
}
