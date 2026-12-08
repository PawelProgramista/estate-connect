import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { routes } from './app.routes'
import { RouterTestingHarness } from '@angular/router/testing';
import { OffersPage } from './features/offers/offers';
import { provideRouter } from '@angular/router';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()]
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should open the offers page as the start page', async () => {
    const harness = await RouterTestingHarness.create();
    const page = await harness.navigateByUrl('/', OffersPage);
    expect(page).toBeTruthy();
  });
});
