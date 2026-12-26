import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { AdminUser, AuthService } from './auth.service';

describe('AuthService', () => {
  let authService: AuthService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    authService = TestBed.inject(AuthService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  function logInAsAdmin(): void {
    authService.login({ username: 'admin', password: 'test-password' }).subscribe();
    httpTesting.expectOne('/api/auth/login').flush({ username: 'admin' });
  }

  it('should send credentials to POST /api/auth/login and remember the logged in admin', () => {
    let loggedInUser: AdminUser | undefined;

    authService
      .login({ username: 'admin', password: 'test-password' })
      .subscribe((adminUser) => (loggedInUser = adminUser));

    const loginRequest = httpTesting.expectOne('/api/auth/login');
    expect(loginRequest.request.method).toBe('POST');
    expect(loginRequest.request.body).toEqual({ username: 'admin', password: 'test-password' });
    loginRequest.flush({ username: 'admin' });

    expect(loggedInUser).toEqual({ username: 'admin' });
    expect(authService.currentUser()).toEqual({ username: 'admin' });
  });

  it('should return the logged in admin from GET /api/auth/me', () => {
    let currentUser: AdminUser | null | undefined;

    authService.getCurrentUser().subscribe((adminUser) => (currentUser = adminUser));

    const currentUserRequest = httpTesting.expectOne('/api/auth/me');
    expect(currentUserRequest.request.method).toBe('GET');
    currentUserRequest.flush({ username: 'admin' });

    expect(currentUser).toEqual({ username: 'admin' });
    expect(authService.currentUser()).toEqual({ username: 'admin' });
  });

  it('should return null when GET /api/auth/me responds with 401', () => {
    logInAsAdmin();
    let currentUser: AdminUser | null | undefined;

    authService.getCurrentUser().subscribe((adminUser) => (currentUser = adminUser));
    httpTesting.expectOne('/api/auth/me').flush(null, { status: 401, statusText: 'Unauthorized' });

    expect(currentUser).toBeNull();
    expect(authService.currentUser()).toBeNull();
  });

  it('should pass other errors from GET /api/auth/me to the caller', () => {
    let receivedError: unknown;

    authService.getCurrentUser().subscribe({ error: (error: unknown) => (receivedError = error) });
    httpTesting
      .expectOne('/api/auth/me')
      .flush(null, { status: 500, statusText: 'Internal Server Error' });

    expect(receivedError).toBeInstanceOf(HttpErrorResponse);
  });

  it('should call POST /api/auth/logout and forget the logged in admin', () => {
    logInAsAdmin();
    let isLogoutCompleted = false;

    authService.logout().subscribe({ complete: () => (isLogoutCompleted = true) });

    const logoutRequest = httpTesting.expectOne('/api/auth/logout');
    expect(logoutRequest.request.method).toBe('POST');
    logoutRequest.flush(null, { status: 204, statusText: 'No Content' });

    expect(isLogoutCompleted).toBe(true);
    expect(authService.currentUser()).toBeNull();
  });

  it('should treat an already expired session as a successful logout', () => {
    logInAsAdmin();
    let receivedError: unknown;

    authService.logout().subscribe({ error: (error: unknown) => (receivedError = error) });
    httpTesting
      .expectOne('/api/auth/logout')
      .flush(null, { status: 401, statusText: 'Unauthorized' });

    expect(receivedError).toBeUndefined();
    expect(authService.currentUser()).toBeNull();
  });
});
