import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  GuardResult,
  Router,
  RouterStateSnapshot,
  UrlTree,
  provideRouter,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Observable, firstValueFrom, of, throwError } from 'rxjs';
import { routes } from '../../app.routes';
import { adminAuthGuard } from './admin-auth.guard';
import { AdminUser, AuthService } from './auth.service';

describe('adminAuthGuard', () => {
  function configureAuthService(currentUserResponse: Observable<AdminUser | null>): void {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        {
          provide: AuthService,
          useValue: {
            currentUser: () => null,
            getCurrentUser: () => currentUserResponse,
          },
        },
      ],
    });
  }

  function runGuard(): Promise<GuardResult> {
    const guardResult = TestBed.runInInjectionContext(() =>
      adminAuthGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot),
    );
    return firstValueFrom(guardResult as Observable<GuardResult>);
  }

  function serializeGuardResult(guardResult: GuardResult): string {
    return TestBed.inject(Router).serializeUrl(guardResult as UrlTree);
  }

  it('should let a logged in admin into the panel', async () => {
    configureAuthService(of({ username: 'admin' }));

    expect(await runGuard()).toBe(true);
  });

  it('should redirect to /admin/login when the admin is not logged in', async () => {
    configureAuthService(of(null));

    expect(serializeGuardResult(await runGuard())).toBe('/admin/login');
  });

  it('should redirect to /admin/login when the session check fails', async () => {
    configureAuthService(throwError(() => new Error('Network error')));

    expect(serializeGuardResult(await runGuard())).toBe('/admin/login');
  });

  it('should protect the /admin route in the application routes', async () => {
    configureAuthService(of(null));

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin');

    expect(TestBed.inject(Router).url).toBe('/admin/login');
  });
});
