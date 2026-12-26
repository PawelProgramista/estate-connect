import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatAutocompleteHarness } from '@angular/material/autocomplete/testing';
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

  it('should restore matching priceRange from initialFilters in compact variant and submit same bounds', async () => {
    const fixture = TestBed.createComponent(OfferSearchForm);
    fixture.componentRef.setInput('variant', 'compact');
    fixture.componentRef.setInput('initialFilters', {
      propertyType: 'APARTMENT',
      minPrice: 500_000,
      maxPrice: 800_000,
      minNumberOfRooms: 3,
    });
    fixture.detectChanges();
    await fixture.whenStable();

    const loader = TestbedHarnessEnvironment.loader(fixture);
    const selects = await loader.getAllHarnesses(MatSelectHarness);
    expect(await selects[1].getValueText()).toBe('500 000 – 800 000 zł');

    const el: HTMLElement = fixture.nativeElement;
    el.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    await fixture.whenStable();

    const parsedUrl = router.parseUrl(router.url);
    expect(parsedUrl.queryParams).toEqual({
      propertyType: 'APARTMENT',
      minPrice: '500000',
      maxPrice: '800000',
      minNumberOfRooms: '3',
    });
  });

  it('should update autocomplete filtered options when initialFilters changes', async () => {
    const fixture = TestBed.createComponent(OfferSearchForm);
    fixture.componentRef.setInput('variant', 'sidebar');
    fixture.componentRef.setInput('availableCities', ['Gdańsk', 'Gdynia', 'Kraków']);
    fixture.componentRef.setInput('availableDistricts', ['Wrzeszcz', 'Oliwa', 'Mokotów']);
    fixture.componentRef.setInput('initialFilters', {
      city: 'Gdańsk',
      district: 'Wrzeszcz',
    });
    fixture.detectChanges();
    await fixture.whenStable();

    const loader = TestbedHarnessEnvironment.loader(fixture);
    const [cityAuto, districtAuto] = await loader.getAllHarnesses(MatAutocompleteHarness);

    await cityAuto.focus();
    const initialCityOptions = await Promise.all(
      (await cityAuto.getOptions()).map((option) => option.getText()),
    );
    expect(initialCityOptions).toEqual(['Gdańsk']);

    await districtAuto.focus();
    const initialDistrictOptions = await Promise.all(
      (await districtAuto.getOptions()).map((option) => option.getText()),
    );
    expect(initialDistrictOptions).toEqual(['Wrzeszcz']);

    fixture.componentRef.setInput('initialFilters', {});
    fixture.detectChanges();
    await fixture.whenStable();

    await cityAuto.focus();
    const updatedCityOptions = await Promise.all(
      (await cityAuto.getOptions()).map((option) => option.getText()),
    );
    expect(updatedCityOptions).toEqual(['Gdańsk', 'Gdynia', 'Kraków']);

    await districtAuto.focus();
    const updatedDistrictOptions = await Promise.all(
      (await districtAuto.getOptions()).map((option) => option.getText()),
    );
    expect(updatedDistrictOptions).toEqual(['Wrzeszcz', 'Oliwa', 'Mokotów']);
  });
});
