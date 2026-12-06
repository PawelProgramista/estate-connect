import { Component } from '@angular/core';
import { SellerContactForm } from './seller-contact-form/seller-contact-form';

@Component({
  imports: [SellerContactForm],
  selector: 'app-sell',
  styleUrl: './sell.scss',
  templateUrl: './sell.html',
})
export class SellPage {}