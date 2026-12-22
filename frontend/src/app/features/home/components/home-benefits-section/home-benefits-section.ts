import { Component } from '@angular/core';

interface ServiceBenefit {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

@Component({
  selector: 'app-home-benefits-section',
  templateUrl: './home-benefits-section.html',
  styleUrl: './home-benefits-section.scss',
})
export class HomeBenefitsSection {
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
}
