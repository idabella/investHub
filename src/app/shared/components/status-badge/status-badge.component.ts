import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  CONSULTATION_STATUS_LABELS,
  ConsultationStatus,
} from '../../../features/consultations/models/consultation.model';
import { TRANSACTION_STATUS_LABELS, TransactionStatus } from '../../../features/revenue/models/transaction.model';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  template: `<span class="badge" [class]="'badge--' + type + ' badge--' + status">{{ label }}</span>`,
  styles: [
    `
      .badge {
        display: inline-flex;
        align-items: center;
        padding: 0.22rem 0.62rem;
        border-radius: 999px;
        border: 1px solid transparent;
        font-size: 0.72rem;
        font-weight: 600;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        line-height: 1.2;
      }
      .badge--consultation.badge--pending {
        background: var(--status-warning-soft);
        color: var(--status-warning-foreground);
        border-color: color-mix(in srgb, var(--status-warning) 14%, transparent);
      }
      .badge--consultation.badge--answered {
        background: var(--status-info-soft);
        color: var(--status-info-foreground);
        border-color: color-mix(in srgb, var(--status-info) 14%, transparent);
      }
      .badge--consultation.badge--scheduled {
        background: var(--status-primary-soft);
        color: var(--color-primary);
        border-color: color-mix(in srgb, var(--color-primary) 14%, transparent);
      }
      .badge--consultation.badge--completed {
        background: var(--status-success-soft);
        color: var(--status-success-foreground);
        border-color: color-mix(in srgb, var(--status-success) 14%, transparent);
      }
      .badge--transaction.badge--paid {
        background: var(--status-success-soft);
        color: var(--status-success-foreground);
        border-color: color-mix(in srgb, var(--status-success) 14%, transparent);
      }
      .badge--transaction.badge--pending {
        background: var(--status-warning-soft);
        color: var(--status-warning-foreground);
        border-color: color-mix(in srgb, var(--status-warning) 14%, transparent);
      }
      .badge--transaction.badge--refunded {
        background: var(--status-danger-soft);
        color: var(--status-danger-foreground);
        border-color: color-mix(in srgb, var(--status-danger) 14%, transparent);
      }
      .badge--priority.badge--high {
        background: var(--status-danger-soft);
        color: var(--status-danger-foreground);
        border-color: color-mix(in srgb, var(--status-danger) 14%, transparent);
      }
      .badge--priority.badge--medium {
        background: var(--status-warning-soft);
        color: var(--status-warning-foreground);
        border-color: color-mix(in srgb, var(--status-warning) 14%, transparent);
      }
      .badge--priority.badge--low {
        background: var(--status-neutral-soft);
        color: var(--status-neutral-foreground);
        border-color: color-mix(in srgb, var(--status-neutral-foreground) 12%, transparent);
      }
    `,
  ],
})
export class StatusBadgeComponent {
  @Input({ required: true }) status!: string;
  @Input() type: 'consultation' | 'transaction' | 'priority' = 'consultation';

  get label(): string {
    if (this.type === 'consultation') {
      return CONSULTATION_STATUS_LABELS[this.status as ConsultationStatus] ?? this.status;
    }
    if (this.type === 'transaction') {
      return TRANSACTION_STATUS_LABELS[this.status as TransactionStatus] ?? this.status;
    }
    const map: Record<string, string> = { high: 'Élevée', medium: 'Moyenne', low: 'Faible' };
    return map[this.status] ?? this.status;
  }
}
