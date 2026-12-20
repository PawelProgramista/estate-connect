import { DecimalPipe } from '@angular/common';
import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Params, Router, RouterLink } from '@angular/router';
import { OfferCard } from '../offers/components/offer-card/offer-card';
import { Offer, PropertyType } from '../offers/offer.model';
import { OfferService } from '../offers/offer.service';

interface PropertyTypeOption {
  readonly value: PropertyType | '';
  readonly label: string;
}

interface PriceRangeOption {
  readonly value: string;
  readonly label: string;
  readonly minPrice?: number;
  readonly maxPrice?: number;
}

interface RoomOption {
  readonly value: number | null;
  readonly label: string;
}

interface TrustMetric {
  readonly value: string;
  readonly label: string;
}

interface ProcessStep {
  readonly number: string;
  readonly text: string;
}

interface ServiceBenefit {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

@Component({
  selector: 'app-home',
  imports: [
    DecimalPipe,
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    OfferCard,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePage implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly offerService = inject(OfferService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly allActiveOffers = signal<Offer[]>([]);
  protected readonly featuredOffers = computed(() => this.allActiveOffers().slice(0, 4));
  protected readonly heroOffer = computed(() => this.allActiveOffers()[0] ?? null);
  protected readonly availableCities = computed(() =>
    Array.from(
      new Set(
        this.allActiveOffers()
          .map((offer) => offer.city.trim())
          .filter((city) => city.length > 0),
      ),
    ).sort((a, b) => a.localeCompare(b, 'pl')),
  );

  protected readonly isLoadingOffers = signal(true);
  protected readonly hasOffersError = signal(false);

  protected readonly propertyTypeOptions: readonly PropertyTypeOption[] = [
    { value: '', label: 'Wszystkie' },
    { value: 'APARTMENT', label: 'Mieszkanie' },
    { value: 'HOUSE', label: 'Dom' },
    { value: 'STUDIO', label: 'Kawalerka' },
  ];

  protected readonly priceRangeOptions: readonly PriceRangeOption[] = [
    { value: '', label: 'Dowolny' },
    { value: 'up-to-500k', label: 'do 500 000 zł', maxPrice: 500000 },
    { value: '500k-800k', label: '500 000 – 800 000 zł', minPrice: 500000, maxPrice: 800000 },
    { value: '800k-1200k', label: '800 000 – 1 200 000 zł', minPrice: 800000, maxPrice: 1200000 },
    { value: 'above-1200k', label: 'powyżej 1 200 000 zł', minPrice: 1200000 },
  ];

  protected readonly roomOptions: readonly RoomOption[] = [
    { value: null, label: 'Dowolna' },
    { value: 1, label: '1+' },
    { value: 2, label: '2+' },
    { value: 3, label: '3+' },
    { value: 4, label: '4+' },
  ];

  protected readonly trustMetrics: readonly TrustMetric[] = [
    { value: '12 lat', label: 'doświadczenia na rynku' },
    { value: '460+', label: 'zamkniętych transakcji' },
    { value: '38 dni', label: 'średni czas sprzedaży' },
    { value: '96%', label: 'ofert sprzedanych w cenie' },
  ];

  protected readonly sellerSteps: readonly ProcessStep[] = [
    { number: '01', text: 'Zgłaszasz nieruchomość' },
    { number: '02', text: 'Kontaktujemy się i ustalamy warunki' },
    { number: '03', text: 'Znajdujemy właściwego kupca' },
  ];

  protected readonly serviceBenefits: readonly ServiceBenefit[] = [
    {
      number: '01',
      title: 'Profesjonalna obsługa',
      description: 'Jeden doświadczony agent koordynuje cały proces.',
    },
    {
      number: '02',
      title: 'Indywidualne podejście',
      description: 'Strategia dopasowana do nieruchomości i Twoich celów.',
    },
    {
      number: '03',
      title: 'Skuteczna promocja',
      description: 'Doskonałe materiały i dotarcie do właściwych klientów.',
    },
    {
      number: '04',
      title: 'Bezpieczna transakcja',
      description: 'Weryfikacja dokumentów i wsparcie aż do przekazania kluczy.',
    },
  ];

  protected readonly searchForm = this.formBuilder.nonNullable.group({
    city: [''],
    propertyType: ['' as PropertyType | ''],
    priceRange: [''],
    minNumberOfRooms: [null as number | null],
  });

  ngOnInit(): void {
    this.loadFeaturedOffers();
  }

  protected onSearch(): void {
    const { city, propertyType, priceRange, minNumberOfRooms } = this.searchForm.getRawValue();
    const queryParams: Params = {};

    const trimmedCity = city.trim();
    if (trimmedCity) {
      queryParams['city'] = trimmedCity;
    }

    if (propertyType) {
      queryParams['propertyType'] = propertyType;
    }

    const selectedPriceRange = this.priceRangeOptions.find((option) => option.value === priceRange);
    if (selectedPriceRange?.minPrice !== undefined) {
      queryParams['minPrice'] = selectedPriceRange.minPrice;
    }
    if (selectedPriceRange?.maxPrice !== undefined) {
      queryParams['maxPrice'] = selectedPriceRange.maxPrice;
    }

    if (minNumberOfRooms !== null) {
      queryParams['minNumberOfRooms'] = minNumberOfRooms;
    }

    void this.router.navigate(['/offers'], { queryParams });
  }

  private loadFeaturedOffers(): void {
    this.isLoadingOffers.set(true);
    this.hasOffersError.set(false);

    this.offerService
      .getAllOffers()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (offers) => {
          this.allActiveOffers.set(offers.filter((offer) => offer.status === 'ACTIVE'));
          this.isLoadingOffers.set(false);
        },
        error: () => {
          this.allActiveOffers.set([]);
          this.hasOffersError.set(true);
          this.isLoadingOffers.set(false);
        },
      });
  }
}
