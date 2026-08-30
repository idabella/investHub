import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, catchError, map } from 'rxjs';
import { MONTHLY_REVENUE, STATS, TRANSACTIONS } from '../../../core/data/mock-data';
import { DashboardStats } from '../../dashboard/models/stats.model';
import { MonthlyRevenue, Transaction } from '../models/transaction.model';
import { AuthService } from '../../../core/services/auth.service';
import { environment } from '../../../../environments/environment';

const EMPTY_REVENUE_STATS: DashboardStats = {
  consultationsThisMonth: 0,
  pendingConsultations: 0,
  monthlyRevenue: 0,
  averageRating: 0,
  revenueThisMonth: 0,
  revenueLastMonth: 0,
  revenueGrowth: 0,
  upcomingPayouts: 0,
};

@Injectable({ providedIn: 'root' })
export class RevenueService {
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
        catchError(() => of({ ...EMPTY_REVENUE_STATS }))
      );
  }

  getMonthlyRevenue(): Observable<MonthlyRevenue[]> {
    if (this.auth.isDemoUser()) {
      return of([...MONTHLY_REVENUE]);
    }

    return this.http
      .get<{ records?: any[] }>(`${environment.apiUrl}/expert/revenue`, {
        headers: this.auth.authHeaders(),
      })
      .pipe(
        map((res) => (res.records || []).map((r) => ({ month: r.month, revenue: r.netAmount || r.grossAmount || 0 }))),
        catchError(() => of([]))
      );
  }

  getTransactions(): Observable<Transaction[]> {
    if (this.auth.isDemoUser()) {
      return of([...TRANSACTIONS]);
    }

    return this.http
      .get<{ transactions?: Transaction[] }>(`${environment.apiUrl}/expert/revenue`, {
        headers: this.auth.authHeaders(),
      })
      .pipe(
        map((res) => res.transactions || []),
        catchError(() => of([]))
      );
  }
}
