import { Component, input } from '@angular/core';

export type BrandLogoVariant = 'default' | 'footer';

@Component({
  selector: 'app-brand-logo',
  templateUrl: './brand-logo.html',
  styleUrl: './brand-logo.scss',
})
export class BrandLogo {
  readonly variant = input<BrandLogoVariant>('default');
}
