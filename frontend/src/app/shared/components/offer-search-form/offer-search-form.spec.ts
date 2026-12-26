import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatSelectHarness } from '@angular/material/select/testing';
import { Router, provideRouter } from '@angular/router';
import { OfferSearchForm } from './offer-search-form';

@Component({ template: '' })
class DummyOffersPage {}

describe('OfferSearchForm', () => {
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OfferSearchForm],
      providers: [provideRouter([{ path: 'offers', component: DummyOffersPage }])],
    }).compileComponents();

    router = TestBed.inject(Router);
  });

  it('should submit selected compact form controls as /offers query params', async () => {
    const fixture = TestBed.createComponent(OfferSearchForm);
    fixture.componentRef.setInput('variant', 'compact');
    fixture.componentRef.setInput('availableCities', ['Gdańsk', 'Gdynia']);
    fixture.detectChanges();

    const loader = TestbedHarnessEnvironment.loader(fixture);
    const el: HTMLElement = fixture.nativeElement;

    const cityInput = el.querySelector<HTMLInputElement>('input[formControlName="city"]')!;
    cityInput.value = 'Gdynia';
    cityInput.dispatchEvent(new Event('input'));

    const selects = await loader.getAllHarnesses(MatSelectHarness);
    await selects[0].clickOptions({ text: 'Dom' });
    await selects[1].clickOptions({ text: 'powyżej 1 200 000 zł' });
    await selects[2].clickOptions({ text: '4+' });

    el.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    await fixture.whenStable();

    const parsedUrl = router.parseUrl(router.url);
    expect(parsedUrl.root.children['primary']?.segments.map((s) => s.path)).toEqual(['offers']);
    expect(parsedUrl.queryParams).toEqual({
      city: 'Gdynia',
      propertyType: 'HOUSE',
      minPrice: '1200000',
      minNumberOfRooms: '4',
    });
  });
});
