import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UPCOMING_MEETINGS, STATS, CONSULTATIONS, INITIAL_SCHEDULE } from '../../../core/data/mock-data';
import { Meeting } from '../models/meeting.model';
import { DashboardStats } from '../models/stats.model';
import { Consultation } from '../../consultations/models/consultation.model';
import { SlotState, HOURS, WEEK_DAYS } from '../../calendar/models/schedule.model';
import { Observable, of, catchError, map } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { environment } from '../../../../environments/environment';

const EMPTY_STATS: DashboardStats = {
  consultationsThisMonth: 0,
  pendingConsultations: 0,
  monthlyRevenue: 0,
  averageRating: 0,
  revenueThisMonth: 0,
  revenueLastMonth: 0,
  revenueGrowth: 0,
  upcomingPayouts: 0,
};

const BLANK_SCHEDULE: SlotState[][] = HOURS.map(() =>
  WEEK_DAYS.map(() => 'available' as SlotState)
);

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);

  getStats(): Observable<DashboardStats> {
    if (this.auth.isDemoUser()) {
      return of({ ...STATS });
    }

    return this.http
      .get<DashboardStats>(`${environment.apiUrl}/expert/stats`, {
        headers: this.auth.authHeaders(),
      })
      .pipe(
        catchError(() => of({ ...EMPTY_STATS }))
      );
  }

  getPendingConsultations(): Observable<Consultation[]> {
    if (this.auth.isDemoUser()) {
      return of(CONSULTATIONS.filter((c) => c.status === 'pending'));
    }

    return this.http
      .get<Consultation[]>(`${environment.apiUrl}/consultations`, {
        headers: this.auth.authHeaders(),
      })
      .pipe(
        map((items) => items.filter((c) => String(c.status).toLowerCase() === 'pending')),
        catchError(() => of([]))
      );
  }

  getUpcomingMeetings(): Observable<Meeting[]> {
    if (this.auth.isDemoUser()) {
      return of([...UPCOMING_MEETINGS]);
    }
    return of([]);
  }

  getSchedulePreview(): Observable<SlotState[][]> {
    if (this.auth.isDemoUser()) {
      return of(INITIAL_SCHEDULE.map((row) => [...row]));
    }
    return of(BLANK_SCHEDULE.map((row) => [...row]));
  }
}
