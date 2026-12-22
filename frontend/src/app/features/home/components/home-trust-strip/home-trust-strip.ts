import { Component } from '@angular/core';

interface TrustMetric {
  readonly value: string;
  readonly label: string;
}

@Component({
  selector: 'app-home-trust-strip',
  templateUrl: './home-trust-strip.html',
  styleUrl: './home-trust-strip.scss',
})
export class HomeTrustStrip {
  protected readonly trustMetrics: readonly TrustMetric[] = [
    { value: '12 lat', label: 'doświadczenia na rynku' },
    { value: '460+', label: 'zamkniętych transakcji' },
    { value: '38 dni', label: 'średni czas sprzedaży' },
    { value: '96%', label: 'ofert sprzedanych w cenie' },
  ];
}
