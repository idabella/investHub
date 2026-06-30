import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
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

@Injectable({ providedIn: 'root' })
export class CalendarService {
  readonly grid = signal<SlotState[][]>(INITIAL_SCHEDULE.map((row) => [...row]));
  readonly rules = signal<RecurringRule[]>([...INITIAL_RECURRING_RULES]);
  readonly weekOffset = signal(0);
  readonly weekSummary = WEEK_SUMMARY;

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
