import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card.component';
import { StatusBadgeComponent } from '../../shared/components/status-badge/status-badge.component';
import { ScheduleLegendComponent } from '../../shared/components/schedule-legend/schedule-legend.component';
import { CurrencyFormatPipe } from '../../shared/pipes/format.pipes';
import { DashboardService } from './services/dashboard.service';
import { Consultation } from '../consultations/models/consultation.model';
import { Meeting } from './models/meeting.model';
import { DashboardStats } from './models/stats.model';
import { SlotState, WEEK_DAYS, HOURS } from '../calendar/models/schedule.model';
import { AppIconComponent } from '../../shared/components/app-icon/app-icon.component';
import { CountryLabelComponent } from '../../shared/components/country-label/country-label.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    RouterLink,
    DatePipe,
    StatCardComponent,
    StatusBadgeComponent,
    ScheduleLegendComponent,
    CurrencyFormatPipe,
    AppIconComponent,
    CountryLabelComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  stats = signal<DashboardStats | null>(null);
  pending = signal<Consultation[]>([]);
  meetings = signal<Meeting[]>([]);
  schedule = signal<SlotState[][]>([]);
  readonly weekDays = WEEK_DAYS;
  readonly hours = HOURS;
  today = new Date();

  constructor(private readonly dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.dashboardService.getStats().subscribe((s) => this.stats.set(s));
    this.dashboardService.getPendingConsultations().subscribe((p) => this.pending.set(p));
    this.dashboardService.getUpcomingMeetings().subscribe((m) => this.meetings.set(m));
    this.dashboardService.getSchedulePreview().subscribe((g) => this.schedule.set(g));
  }

  greeting(): string {
    const h = new Date().getHours();
    if (h < 12) return 'Bonjour';
    if (h < 18) return 'Bon après-midi';
    return 'Bonsoir';
  }
}
