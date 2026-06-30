import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppIconName } from '../../../core/icons/app-icons';
import { AppIconComponent } from '../app-icon/app-icon.component';

export type StatCardVariant = 'default' | 'gold' | 'warning' | 'success';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule, AppIconComponent],
  templateUrl: './stat-card.component.html',
  styleUrl: './stat-card.component.scss',
})
export class StatCardComponent {
  @Input({ required: true }) label!: string;
  @Input({ required: true }) value!: string;
  @Input() delta?: string;
  @Input() trend: 'up' | 'down' | 'neutral' = 'neutral';
  @Input() icon: AppIconName = 'chart-area';
  @Input() variant: StatCardVariant = 'default';
}
