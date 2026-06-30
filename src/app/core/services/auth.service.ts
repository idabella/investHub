import { Injectable, signal } from '@angular/core';
import { delay, Observable, of, tap } from 'rxjs';

const AUTH_KEY = 'ti_auth';
const DEMO_EMAIL = 'mehdi@mbs-counsel.tn';
const DEMO_PASSWORD = 'demo2026';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly isAuthenticated = signal(this.hasStoredAuth());
  readonly userName = signal('Mehdi');

  login(email: string, password: string): Observable<boolean> {
    return of(true).pipe(
      delay(700),
      tap(() => {
        localStorage.setItem(AUTH_KEY, 'true');
        this.isAuthenticated.set(true);
      }),
    );
  }

  logout(): void {
    localStorage.removeItem(AUTH_KEY);
    this.isAuthenticated.set(false);
  }

  getDemoCredentials(): { email: string; password: string } {
    return { email: DEMO_EMAIL, password: DEMO_PASSWORD };
  }

  private hasStoredAuth(): boolean {
    return localStorage.getItem(AUTH_KEY) === 'true';
  }
}
