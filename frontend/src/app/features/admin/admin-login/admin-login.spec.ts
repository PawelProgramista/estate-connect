import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { AdminLoginPage } from './admin-login';

describe('Admin Login Page', () => {
  let fixture: ComponentFixture<AdminLoginPage>;
  let httpTesting: HttpTestingController;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminLoginPage],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
    vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);

    fixture = TestBed.createComponent(AdminLoginPage);
    await fixture.whenStable();
  });

  afterEach(() => {
    httpTesting.verify();
  });

  function fillAndSubmitForm(username: string, password: string): void {
    const pageElement: HTMLElement = fixture.nativeElement;
    const usernameInput = pageElement.querySelector<HTMLInputElement>(
      'input[formControlName="username"]',
    )!;
    const passwordInput = pageElement.querySelector<HTMLInputElement>(
      'input[formControlName="password"]',
    )!;

    usernameInput.value = username;
    usernameInput.dispatchEvent(new Event('input'));
    passwordInput.value = password;
    passwordInput.dispatchEvent(new Event('input'));

    pageElement.querySelector('form')!.dispatchEvent(new Event('submit'));
    fixture.detectChanges();
  }

  it('should not send a request when the form is empty', () => {
    fillAndSubmitForm('', '');

    httpTesting.expectNone('/api/auth/login');
    const pageElement: HTMLElement = fixture.nativeElement;
    expect(pageElement.textContent).toContain('Podaj login.');
    expect(pageElement.textContent).toContain('Podaj hasło.');
  });

  it('should log in with trimmed username and go to /admin', () => {
    fillAndSubmitForm('  admin  ', 'test-password');

    const loginRequest = httpTesting.expectOne('/api/auth/login');
    expect(loginRequest.request.body).toEqual({ username: 'admin', password: 'test-password' });
    loginRequest.flush({ username: 'admin' });

    expect(router.navigateByUrl).toHaveBeenCalledWith('/admin');
  });

  it('should show a message when the username or password is wrong', () => {
    fillAndSubmitForm('admin', 'wrong-password');

    httpTesting
      .expectOne('/api/auth/login')
      .flush(null, { status: 401, statusText: 'Unauthorized' });
    fixture.detectChanges();

    const pageElement: HTMLElement = fixture.nativeElement;
    expect(pageElement.querySelector('[role="alert"]')?.textContent).toContain(
      'Nieprawidłowy login lub hasło.',
    );
    expect(router.navigateByUrl).not.toHaveBeenCalled();
  });

  it('should show a general message when the server is unavailable', () => {
    fillAndSubmitForm('admin', 'test-password');

    httpTesting
      .expectOne('/api/auth/login')
      .flush(null, { status: 500, statusText: 'Internal Server Error' });
    fixture.detectChanges();

    const pageElement: HTMLElement = fixture.nativeElement;
    expect(pageElement.querySelector('[role="alert"]')?.textContent).toContain(
      'Nie udało się zalogować. Spróbuj ponownie później.',
    );
  });
});
