import { Injectable, signal } from '@angular/core';
import { UPCOMING_MEETINGS, STATS, CONSULTATIONS, INITIAL_SCHEDULE } from '../../../core/data/mock-data';
import { Meeting } from '../models/meeting.model';
import { DashboardStats } from '../models/stats.model';
import { Consultation } from '../../consultations/models/consultation.model';
import { SlotState } from '../../calendar/models/schedule.model';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  getStats(): Observable<DashboardStats> {
    return of({ ...STATS });
  }

  getPendingConsultations(): Observable<Consultation[]> {
    return of(CONSULTATIONS.filter((c) => c.status === 'pending'));
  }

  getUpcomingMeetings(): Observable<Meeting[]> {
    return of([...UPCOMING_MEETINGS]);
  }

  getSchedulePreview(): Observable<SlotState[][]> {
    return of(INITIAL_SCHEDULE.map((row) => [...row]));
  }
}
