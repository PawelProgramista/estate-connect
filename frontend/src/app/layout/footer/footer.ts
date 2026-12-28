import { Component } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { RouterLink } from '@angular/router';
import { BrandLogo } from '../../shared/components/brand-logo/brand-logo';

@Component({
  selector: 'app-footer',
  imports: [MatDividerModule, RouterLink, BrandLogo],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer { }
