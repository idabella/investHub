import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable, tap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import type { RegisterRequest, RegisterResponse } from '../../features/auth/register/models/register.models';
import { ApiRole, AuthUser, LoginResponse } from '../models/auth.model';
import { decodeMockJwt } from '../utils/jwt.util';

const AUTH_KEY = 'ti_auth';
const TOKEN_KEY = 'ti_token';
const USER_KEY = 'ti_user';
const DEMO_EMAIL = 'mehdi@mbs-counsel.tn';
const DEMO_PASSWORD = 'demo2026';

const ROLE_HOME: Record<ApiRole, string> = {
  EXPERT: '/dashboard',
  INVESTOR: '/dashboard/investor',
  LOCAL_PARTNER: '/dashboard/partner',
  INTERNATIONAL_COMPANY: '/dashboard/company',
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly isAuthenticated = signal(this.hasStoredAuth());
  readonly userName = signal(this.readUser()?.name ?? 'Mehdi');
  readonly userEmail = signal(this.readUser()?.email ?? '');
  readonly role = signal<ApiRole | null>(this.readUser()?.role ?? null);

  constructor(private readonly http: HttpClient) {}

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, { email, password }).pipe(
      tap((res) => this.persist(res)),
    );
  }

  loginWithGoogle(): Observable<LoginResponse> {
    return throwError(() => new Error('GOOGLE_AUTH_NOT_CONFIGURED'));
  }

  logout(): void {
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.isAuthenticated.set(false);
    this.userEmail.set('');
    this.role.set(null);
  }

  register(payload: RegisterRequest): Observable<RegisterResponse> {
    const roleMap: Record<RegisterRequest['role'], ApiRole> = {
      investor: 'INVESTOR',
      expert: 'EXPERT',
      'local-partner': 'LOCAL_PARTNER',
      'international-company': 'INTERNATIONAL_COMPANY',
    };
    return this.http.post<RegisterResponse>(`${environment.apiUrl}/auth/register`, {
      ...payload,
      role: roleMap[payload.role],
    });
  }

  requestPasswordReset(email: string): Observable<{ success: boolean; message: string; resetLink?: string; resetToken?: string }> {
    return this.http.post<{ success: boolean; message: string; resetLink?: string; resetToken?: string }>(
      `${environment.apiUrl}/auth/forgot-password`,
      { email },
    );
  }

  validateResetToken(token: string): Observable<{ valid: boolean }> {
    return this.http.get<{ valid: boolean }>(`${environment.apiUrl}/auth/reset-token`, {
      params: { token },
    });
  }

  confirmPasswordReset(token: string, password: string): Observable<{ success: boolean }> {
    return this.http.post<{ success: boolean }>(`${environment.apiUrl}/auth/reset-password`, {
      token,
      password,
    });
  }

  authHeaders(): HttpHeaders {
    const token = localStorage.getItem(TOKEN_KEY);
    return token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : new HttpHeaders();
  }

  homeRoute(): string {
    const role = this.role();
    return role ? ROLE_HOME[role] : '/auth';
  }

  getDemoCredentials(): { email: string; password: string } {
    return { email: DEMO_EMAIL, password: DEMO_PASSWORD };
  }

  isDemoUser(): boolean {
    const email = (this.userEmail() || '').toLowerCase().trim();
    return email === DEMO_EMAIL || email === 'admin@investintunisia.tn';
  }

  static errorMessage(err: unknown, fallback: string): string {
    if (err instanceof HttpErrorResponse) {
      const msg = err.error?.message;
      if (typeof msg === 'string' && msg) return msg;
    }
    return fallback;
  }

  private persist(res: LoginResponse): void {
    const payload = decodeMockJwt(res.token);
    const role = payload?.role ?? res.user.role;
    const name = payload?.name ?? res.user.name;
    const email = payload?.email ?? res.user.email;
    localStorage.setItem(AUTH_KEY, 'true');
    localStorage.setItem(TOKEN_KEY, res.token);
    localStorage.setItem(USER_KEY, JSON.stringify({ ...res.user, role, name, email }));
    this.isAuthenticated.set(true);
    this.userName.set(name);
    this.userEmail.set(email);
    this.role.set(role);
  }

  private readUser(): AuthUser | null {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? (JSON.parse(raw) as AuthUser) : null;
    } catch {
      return null;
    }
  }

  private hasStoredAuth(): boolean {
    return localStorage.getItem(AUTH_KEY) === 'true' && !!localStorage.getItem(TOKEN_KEY);
  }
}
