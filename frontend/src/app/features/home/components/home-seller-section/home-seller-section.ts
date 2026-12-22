import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

interface ProcessStep {
  readonly number: string;
  readonly text: string;
}

@Component({
  selector: 'app-home-seller-section',
  imports: [RouterLink, MatButtonModule, MatIconModule],
  templateUrl: './home-seller-section.html',
  styleUrl: './home-seller-section.scss',
})
export class HomeSellerSection {
  protected readonly sellerSteps: readonly ProcessStep[] = [
    { number: '01', text: 'Zgłaszasz nieruchomość' },
    { number: '02', text: 'Kontaktujemy się i ustalamy warunki' },
    { number: '03', text: 'Znajdujemy właściwego kupca' },
  ];
}
