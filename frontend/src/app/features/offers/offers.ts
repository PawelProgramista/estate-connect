import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { OfferCard } from './components/offer-card/offer-card';
import { Offer } from './offer.model';
import { OfferService } from './offer.service';

@Component({
  imports: [OfferCard, MatProgressSpinnerModule, MatIconModule],
  selector: 'app-offers',
  styleUrl: './offers.scss',
  templateUrl: './offers.html',
})
export class OffersPage implements OnInit {
  private readonly offerService = inject(OfferService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly offers = signal<Offer[]>([]);
  protected readonly isLoading = signal(true);
  protected readonly hasError = signal(false);

  ngOnInit(): void {
    this.loadOffers();
  }

  private loadOffers(): void {
    this.isLoading.set(true);
    this.hasError.set(false);

    this.offerService
      .getAllOffers()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (offers) => {
          this.offers.set(offers);
          this.isLoading.set(false);
        },
        error: () => {
          this.hasError.set(true);
          this.isLoading.set(false);
        },
      });
  }
}
