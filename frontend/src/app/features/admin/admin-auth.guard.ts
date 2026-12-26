import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { AuthService } from './auth.service';

export const adminAuthGuard: CanActivateChildFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const loginPageUrlTree = router.createUrlTree(['/admin/login']);

  return authService.getCurrentUser().pipe(
    map((adminUser) => (adminUser ? true : loginPageUrlTree)),
    catchError(() => of(loginPageUrlTree)),
  );
};
