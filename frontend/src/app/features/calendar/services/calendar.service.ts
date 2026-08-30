import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../../../environments/environment';
import {
  INITIAL_RECURRING_RULES,
  INITIAL_SCHEDULE,
  WEEK_SUMMARY,
} from '../../../core/data/mock-data';
import {
  HOURS,
  RecurringRule,
  SlotState,
  WEEK_DAYS,
} from '../models/schedule.model';
import { AuthService } from '../../../core/services/auth.service';

const BLANK_CALENDAR_GRID: SlotState[][] = HOURS.map(() =>
  WEEK_DAYS.map(() => 'available' as SlotState)
);

const EMPTY_WEEK_SUMMARY = {
  bookedAppointments: 0,
  availableSlots: 0,
  blockedHours: 0,
  utilisationPercent: 0,
};

@Injectable({ providedIn: 'root' })
export class CalendarService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);

  readonly grid = signal<SlotState[][]>(
    this.auth.isDemoUser()
      ? INITIAL_SCHEDULE.map((row) => [...row])
      : BLANK_CALENDAR_GRID.map((row) => [...row])
  );
  readonly rules = signal<RecurringRule[]>(
    this.auth.isDemoUser() ? [...INITIAL_RECURRING_RULES] : []
  );
  readonly weekOffset = signal(0);
  readonly weekSummary = this.auth.isDemoUser() ? WEEK_SUMMARY : EMPTY_WEEK_SUMMARY;

  getWeekDays(): readonly string[] {
    return WEEK_DAYS;
  }

  getHours(): readonly number[] {
    return HOURS;
  }

  toggleSlot(dayIndex: number, hourIndex: number): 'ok' | 'booked' {
    const current = this.grid()[hourIndex][dayIndex];
    if (current === 'booked') {
      return 'booked';
    }
    const next: SlotState = current === 'available' ? 'blocked' : 'available';
    this.grid.update((grid) => {
      const copy = grid.map((row) => [...row]);
      copy[hourIndex][dayIndex] = next;
      return copy;
    });

    if (this.auth.isAuthenticated() && !this.auth.isDemoUser()) {
      this.http
        .post(
          `${environment.apiUrl}/expert/calendar`,
          { slots: [{ dayIndex, hourIndex, state: next }] },
          { headers: this.auth.authHeaders() }
        )
        .subscribe();
    }

    return 'ok';
  }

  addRule(rule: Omit<RecurringRule, 'id'>): void {
    const id = `R-${Date.now()}`;
    this.rules.update((items) => [...items, { ...rule, id }]);
  }

  removeRule(id: string): void {
    this.rules.update((items) => items.filter((r) => r.id !== id));
  }

  navigateWeek(delta: number): void {
    this.weekOffset.update((v) => v + delta);
  }

  getWeekLabel(): Observable<string> {
    const today = new Date();
    today.setDate(today.getDate() + this.weekOffset() * 7);
    const start = new Date(today);
    start.setDate(today.getDate() - ((today.getDay() + 6) % 7));
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    const fmt = (d: Date) =>
      d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
    return of(`${fmt(start)} — ${fmt(end)}`);
  }
}
