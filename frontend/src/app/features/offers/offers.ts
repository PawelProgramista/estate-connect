import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { EMPTY, catchError, map, switchMap } from 'rxjs';
import { OfferCard } from './components/offer-card/offer-card';
import { Offer, OfferFilters, PropertyType } from './offer.model';
import { OfferService } from './offer.service';

const VALID_PROPERTY_TYPES: readonly PropertyType[] = ['APARTMENT', 'HOUSE', 'STUDIO'];

@Component({
  imports: [OfferCard, MatProgressSpinnerModule, MatIconModule],
  selector: 'app-offers',
  styleUrl: './offers.scss',
  templateUrl: './offers.html',
})
export class OffersPage implements OnInit {
  private readonly offerService = inject(OfferService);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly offers = signal<Offer[]>([]);
  protected readonly isLoading = signal(true);
  protected readonly hasError = signal(false);

  ngOnInit(): void {
    this.route.queryParamMap
      .pipe(
        map((params) => this.parseFilters(params)),
        switchMap((filters) => {
          this.isLoading.set(true);
          this.hasError.set(false);

          return this.offerService.getAllOffers(filters).pipe(
            map((offers) =>
              filters.propertyType
                ? offers.filter((offer) => offer.propertyType === filters.propertyType)
                : offers,
            ),
            catchError(() => {
              this.offers.set([]);
              this.hasError.set(true);
              this.isLoading.set(false);
              return EMPTY;
            }),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((offers) => {
        this.offers.set(offers);
        this.isLoading.set(false);
      });
  }

  private parseFilters(params: ParamMap): OfferFilters {
    const filters: OfferFilters = {};

    const city = params.get('city')?.trim();
    if (city) {
      filters.city = city;
    }

    const rawPropertyType = params.get('propertyType')?.trim().toUpperCase();
    if (rawPropertyType && VALID_PROPERTY_TYPES.includes(rawPropertyType as PropertyType)) {
      filters.propertyType = rawPropertyType as PropertyType;
    }

    const minPrice = this.parseNonNegativeNumber(params.get('minPrice'));
    if (minPrice !== undefined) {
      filters.minPrice = minPrice;
    }

    const maxPrice = this.parseNonNegativeNumber(params.get('maxPrice'));
    if (maxPrice !== undefined) {
      filters.maxPrice = maxPrice;
    }

    const minNumberOfRooms = this.parsePositiveInteger(params.get('minNumberOfRooms'));
    if (minNumberOfRooms !== undefined) {
      filters.minNumberOfRooms = minNumberOfRooms;
    }

    return filters;
  }

  private parseNonNegativeNumber(rawValue: string | null): number | undefined {
    if (rawValue === null || rawValue.trim() === '') {
      return undefined;
    }
    const parsed = Number(rawValue);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
  }

  private parsePositiveInteger(rawValue: string | null): number | undefined {
    if (rawValue === null || rawValue.trim() === '') {
      return undefined;
    }
    const parsed = Number(rawValue);
    return Number.isInteger(parsed) && parsed > 0 ? parsed : undefined;
  }
}
