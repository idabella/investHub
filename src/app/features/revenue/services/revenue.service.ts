import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { MONTHLY_REVENUE, STATS, TRANSACTIONS } from '../../../core/data/mock-data';
import { DashboardStats } from '../../dashboard/models/stats.model';
import { MonthlyRevenue, Transaction } from '../models/transaction.model';

@Injectable({ providedIn: 'root' })
export class RevenueService {
  getStats(): Observable<DashboardStats> {
    return of({ ...STATS });
  }

  getMonthlyRevenue(): Observable<MonthlyRevenue[]> {
    return of([...MONTHLY_REVENUE]);
  }

  getTransactions(): Observable<Transaction[]> {
    return of([...TRANSACTIONS]);
  }
}
