import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SellerContactForm } from './seller-contact-form';

describe('SellerContactForm', () => {
  let component: SellerContactForm;
  let fixture: ComponentFixture<SellerContactForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SellerContactForm],
    }).compileComponents();

    fixture = TestBed.createComponent(SellerContactForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
