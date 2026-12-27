import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { EMPTY, catchError, map, switchMap, tap } from 'rxjs';
import { OfferCard } from '../../shared/components/offer-card/offer-card';
import { OfferSearchForm } from '../../shared/components/offer-search-form/offer-search-form';
import { Offer, OfferFilters, isPropertyType } from './offer.model';
import { OfferService } from './offer.service';

@Component({
  imports: [OfferSearchForm, OfferCard, MatProgressSpinnerModule, MatIconModule],
  selector: 'app-offers',
  styleUrl: './offers.scss',
  templateUrl: './offers.html',
})
export class OffersPage implements OnInit {
  private readonly offerService = inject(OfferService);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly offers = signal<Offer[]>([]);
  protected readonly activeFilters = signal<OfferFilters>({});
  protected readonly availableCities = signal<string[]>([]);
  protected readonly availableDistricts = signal<string[]>([]);
  protected readonly isLoading = signal(true);
  protected readonly hasError = signal(false);

  private filterOptionsState: 'idle' | 'loading' | 'loaded' = 'idle';

  ngOnInit(): void {
    this.route.queryParamMap
      .pipe(
        map((params) => this.parseFilters(params)),
        switchMap((filters) => {
          this.activeFilters.set(filters);
          this.isLoading.set(true);
          this.hasError.set(false);

          const hasActiveFilters = Object.keys(filters).length > 0;
          if (hasActiveFilters && this.filterOptionsState === 'idle') {
            this.loadAllFilterOptions();
          }

          return this.offerService.getAllOffers(filters).pipe(
            tap(() => {
              if (!hasActiveFilters) {
                this.filterOptionsState = 'loaded';
              }
            }),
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
        this.updateFilterOptions(offers);
        this.isLoading.set(false);
      });
  }

  private loadAllFilterOptions(): void {
    this.filterOptionsState = 'loading';

    this.offerService
      .getAllOffers()
      .pipe(
        catchError(() => {
          this.filterOptionsState = 'idle';
          return EMPTY;
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((allOffers) => {
        this.filterOptionsState = 'loaded';
        this.updateFilterOptions(allOffers);
      });
  }

  private updateFilterOptions(offers: Offer[]): void {
    const cities = new Set(this.availableCities());
    const districts = new Set(this.availableDistricts());

    for (const offer of offers) {
      if (offer.city?.trim()) {
        cities.add(offer.city.trim());
      }
      if (offer.district?.trim()) {
        districts.add(offer.district.trim());
      }
    }

    this.availableCities.set(Array.from(cities).sort((a, b) => a.localeCompare(b, 'pl')));
    this.availableDistricts.set(Array.from(districts).sort((a, b) => a.localeCompare(b, 'pl')));
  }

  private parseFilters(params: ParamMap): OfferFilters {
    const filters: OfferFilters = {};

    const city = params.get('city')?.trim();
    if (city) {
      filters.city = city;
    }

    const district = params.get('district')?.trim();
    if (district) {
      filters.district = district;
    }

    const rawPropertyType = params.get('propertyType')?.trim().toUpperCase();
    if (rawPropertyType && isPropertyType(rawPropertyType)) {
      filters.propertyType = rawPropertyType;
    }

    const minPrice = this.parseNonNegativeNumber(params.get('minPrice'));
    if (minPrice !== undefined) {
      filters.minPrice = minPrice;
    }

    const maxPrice = this.parseNonNegativeNumber(params.get('maxPrice'));
    if (maxPrice !== undefined) {
      filters.maxPrice = maxPrice;
    }

    const minArea = this.parseNonNegativeNumber(params.get('minArea'));
    if (minArea !== undefined) {
      filters.minArea = minArea;
    }

    const maxArea = this.parseNonNegativeNumber(params.get('maxArea'));
    if (maxArea !== undefined) {
      filters.maxArea = maxArea;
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
