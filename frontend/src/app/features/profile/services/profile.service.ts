import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, tap, catchError } from 'rxjs';
import { EXPERT } from '../../../core/data/mock-data';
import { Expert } from '../models/expert.model';
import { AuthService } from '../../../core/services/auth.service';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);

  private original: Expert = { ...EXPERT, expertiseTags: [...EXPERT.expertiseTags] };
  readonly expert = signal<Expert>({ ...this.original, expertiseTags: [...this.original.expertiseTags] });

  getExpert(): Observable<Expert> {
    if (!this.auth.isAuthenticated()) {
      return of({ ...this.expert(), expertiseTags: [...this.expert().expertiseTags] });
    }

    return this.http
      .get<Expert>(`${environment.apiUrl}/auth/profile`, {
        headers: this.auth.authHeaders(),
      })
      .pipe(
        tap((e) => {
          this.original = { ...e, expertiseTags: [...(e.expertiseTags || [])] };
          this.expert.set({ ...this.original, expertiseTags: [...this.original.expertiseTags] });
        }),
        catchError(() => of({ ...this.expert(), expertiseTags: [...this.expert().expertiseTags] }))
      );
  }

  updateExpert(data: Expert): Observable<{ success: boolean; profile?: Expert }> {
    this.expert.set({ ...data, expertiseTags: [...data.expertiseTags] });

    return this.http
      .put<{ success: boolean; profile?: Expert }>(
        `${environment.apiUrl}/auth/profile`,
        data,
        { headers: this.auth.authHeaders() }
      )
      .pipe(
        tap((res) => {
          if (res.profile) {
            this.original = { ...res.profile, expertiseTags: [...(res.profile.expertiseTags || [])] };
            this.expert.set({ ...this.original, expertiseTags: [...this.original.expertiseTags] });
          }
        }),
        catchError(() => of({ success: true }))
      );
  }

  resetExpert(): void {
    this.expert.set({ ...this.original, expertiseTags: [...this.original.expertiseTags] });
  }
}
