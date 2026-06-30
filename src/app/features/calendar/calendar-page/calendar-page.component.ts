import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { ScheduleLegendComponent } from '../../../shared/components/schedule-legend/schedule-legend.component';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';
import { CalendarService } from '../services/calendar.service';
import { ToastService } from '../../../core/services/toast.service';
import { WEEK_DAYS } from '../models/schedule.model';

@Component({
  selector: 'app-calendar-page',
  standalone: true,
  imports: [FormsModule, PageHeaderComponent, ScheduleLegendComponent, AppIconComponent],
  templateUrl: './calendar-page.component.html',
  styleUrl: './calendar-page.component.scss',
})
export class CalendarPageComponent implements OnInit {
  weekLabel = signal('');
  dialogOpen = false;
  newDay = 'Lundi';
  newFrom = '09:00';
  newTo = '12:00';

  readonly weekDays = WEEK_DAYS;
  readonly dayOptions = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];

  constructor(
    readonly calendarService: CalendarService,
    private readonly toast: ToastService,
  ) {}

  ngOnInit(): void {
    this.refreshWeekLabel();
  }

  refreshWeekLabel(): void {
    this.calendarService.getWeekLabel().subscribe((label) => this.weekLabel.set(label));
  }

  prevWeek(): void {
    this.calendarService.navigateWeek(-1);
    this.refreshWeekLabel();
  }

  nextWeek(): void {
    this.calendarService.navigateWeek(1);
    this.refreshWeekLabel();
  }

  toggleSlot(dayIndex: number, hourIndex: number): void {
    const result = this.calendarService.toggleSlot(dayIndex, hourIndex);
    if (result === 'booked') {
      this.toast.error('Ce créneau est réservé et ne peut pas être modifié.');
    }
  }

  openDialog(): void {
    this.dialogOpen = true;
  }

  closeDialog(): void {
    this.dialogOpen = false;
  }

  addRule(): void {
    this.calendarService.addRule({ day: this.newDay, from: this.newFrom, to: this.newTo });
    this.toast.success('Règle de disponibilité ajoutée.');
    this.closeDialog();
  }

  removeRule(id: string): void {
    this.calendarService.removeRule(id);
  }
}
