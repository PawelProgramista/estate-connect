import { HttpClient, HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, catchError, of, tap, throwError } from 'rxjs';

export interface AdminLoginRequest {
  username: string;
  password: string;
}

export interface AdminUser {
  username: string;
}

function isUnauthorizedError(error: unknown): boolean {
  return error instanceof HttpErrorResponse && error.status === HttpStatusCode.Unauthorized;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly httpClient = inject(HttpClient);
  private readonly authApiUrl = '/api/auth';
  private readonly currentUserState = signal<AdminUser | null>(null);

  readonly currentUser = this.currentUserState.asReadonly();

  login(loginRequest: AdminLoginRequest): Observable<AdminUser> {
    return this.httpClient
      .post<AdminUser>(`${this.authApiUrl}/login`, loginRequest)
      .pipe(tap((adminUser) => this.currentUserState.set(adminUser)));
  }

  logout(): Observable<void> {
    return this.httpClient.post<void>(`${this.authApiUrl}/logout`, null).pipe(
      catchError((error: unknown) =>
        isUnauthorizedError(error) ? of(undefined) : throwError(() => error),
      ),
      tap(() => this.currentUserState.set(null)),
    );
  }

  getCurrentUser(): Observable<AdminUser | null> {
    return this.httpClient.get<AdminUser>(`${this.authApiUrl}/me`).pipe(
      catchError((error: unknown) =>
        isUnauthorizedError(error) ? of(null) : throwError(() => error),
      ),
      tap((adminUser) => this.currentUserState.set(adminUser)),
    );
  }
}
