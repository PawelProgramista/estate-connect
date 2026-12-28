import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { AdminPage } from './admin';
import { AuthService } from './auth.service';

describe('Admin Page', () => {
  let fixture: ComponentFixture<AdminPage>;
  let httpTesting: HttpTestingController;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminPage],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpTesting = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
    vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);

    TestBed.inject(AuthService).getCurrentUser().subscribe();
    httpTesting.expectOne('/api/auth/me').flush({ username: 'admin' });

    fixture = TestBed.createComponent(AdminPage);
    await fixture.whenStable();
  });

  afterEach(() => {
    httpTesting.verify();
  });

  function clickLogoutButton(): void {
    const pageElement: HTMLElement = fixture.nativeElement;
    pageElement.querySelector<HTMLButtonElement>('button')!.click();
    fixture.detectChanges();
  }

  it('should show the logged in admin', () => {
    const pageElement: HTMLElement = fixture.nativeElement;
    expect(pageElement.textContent).toContain('Zalogowano jako admin');
  });

  it('should log out and go to /admin/login', () => {
    clickLogoutButton();

    const logoutRequest = httpTesting.expectOne('/api/auth/logout');
    expect(logoutRequest.request.method).toBe('POST');
    logoutRequest.flush(null, { status: 204, statusText: 'No Content' });

    expect(router.navigateByUrl).toHaveBeenCalledWith('/admin/login');
  });

  it('should stay on the panel when logout fails', () => {
    clickLogoutButton();

    httpTesting
      .expectOne('/api/auth/logout')
      .flush(null, { status: 500, statusText: 'Internal Server Error' });

    expect(router.navigateByUrl).not.toHaveBeenCalled();
  });
});
