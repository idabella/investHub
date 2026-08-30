import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError, map } from 'rxjs';
import { CONSULTATIONS } from '../../../core/data/mock-data';
import { Consultation } from '../models/consultation.model';
import { AuthService } from '../../../core/services/auth.service';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ConsultationService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);
  private consultations = [...CONSULTATIONS];

  getAll(): Observable<Consultation[]> {
    if (this.auth.isDemoUser()) {
      return of([...this.consultations]);
    }

    // Connect to backend for real/new expert (returns their own consultations, initially empty)
    return this.http
      .get<Consultation[]>(`${environment.apiUrl}/consultations`, {
        headers: this.auth.authHeaders(),
      })
      .pipe(
        catchError(() => of([]))
      );
  }

  getById(id: string): Observable<Consultation | null> {
    if (this.auth.isDemoUser()) {
      const found = this.consultations.find((c) => c.id === id);
      return of(found ?? this.consultations[0]);
    }

    return this.http
      .get<Consultation>(`${environment.apiUrl}/consultations/${id}`, {
        headers: this.auth.authHeaders(),
      })
      .pipe(
        catchError(() => of(null))
      );
  }

  reply(id: string, content: string): Observable<{ success: boolean; message?: string }> {
    if (this.auth.isDemoUser()) {
      const found = this.consultations.find((c) => c.id === id);
      if (found) {
        found.status = 'answered';
        found.history = found.history || [];
        found.history.push({
          id: `h_${Date.now()}`,
          role: 'expert',
          message: content,
          at: 'À l’instant',
          status: 'answered',
        });
      }
      return of({ success: true, message: 'Réponse transmise avec succès.' });
    }

    return this.http.post<{ success: boolean; message?: string }>(
      `${environment.apiUrl}/consultations/${id}/reply`,
      { content },
      { headers: this.auth.authHeaders() }
    );
  }
}
