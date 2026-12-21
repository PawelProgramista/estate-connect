import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Offer } from '../offers/offer.model';
import { OfferService } from '../offers/offer.service';
import { HomeBenefitsSection } from './components/home-benefits-section/home-benefits-section';
import { HomeContactCtaSection } from './components/home-contact-cta-section/home-contact-cta-section';
import { HomeFeaturedSection } from './components/home-featured-section/home-featured-section';
import { HomeHeroSection } from './components/home-hero-section/home-hero-section';
import { HomeSellerSection } from './components/home-seller-section/home-seller-section';
import { HomeTrustStrip } from './components/home-trust-strip/home-trust-strip';

@Component({
  selector: 'app-home',
  imports: [
    HomeHeroSection,
    HomeTrustStrip,
    HomeFeaturedSection,
    HomeSellerSection,
    HomeBenefitsSection,
    HomeContactCtaSection,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePage implements OnInit {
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

  ngOnInit(): void {
    this.loadFeaturedOffers();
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
