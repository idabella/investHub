import {
  Component,
  Input,
  OnInit,
  OnChanges,
  signal,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  inject,
  NgZone,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppIconName } from '../../../core/icons/app-icons';
import { AppIconComponent } from '../app-icon/app-icon.component';


/** Duration of the counter animation in milliseconds. */
const COUNTER_DURATION = 1400;

/** Ease-out cubic easing function. */
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Splits a value string like "18\u202F450\u00A0€", "4.8/5", "47" into
 * { prefix, target, decimals, suffix }.
 * Returns null when there is no numeric portion.
 */
function parseValue(raw: string): {
  prefix: string;
  target: number;
  decimals: number;
  suffix: string;
} | null {
  // Strip narrow no-break spaces and regular spaces used as thousand separators
  // in French locale, then match numeric portion.
  // Pattern: optional non-digit prefix, digits (with possible spaces/NNBSP as
  // thousands separators), optional decimal part, then suffix.
  const match = raw.match(/^([^0-9]*)(\d[\d\u00A0\u202F\s]*([.,]\d+)?)(.*)$/u);
  if (!match) return null;

  const prefix = match[1] ?? '';
  // Remove all space-like thousand separators before parsing
  const numStr = (match[2] ?? '').replace(/[\u00A0\u202F\s]/g, '').replace(',', '.');
  const suffix = match[4] ?? '';
  const target = parseFloat(numStr);
  if (isNaN(target)) return null;

  const dotIdx = numStr.indexOf('.');
  const decimals = dotIdx >= 0 ? numStr.length - dotIdx - 1 : 0;

  return { prefix, target, decimals, suffix };
}

@Component({
  selector: 'app-stat-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, AppIconComponent],
  templateUrl: './stat-card.component.html',
  styleUrl: './stat-card.component.scss',
})
export class StatCardComponent implements OnInit, OnChanges {
  @Input({ required: true }) label!: string;
  @Input({ required: true }) value!: string;
  @Input() delta?: string;
  @Input() trend: 'up' | 'down' | 'neutral' = 'neutral';
  @Input() icon: AppIconName = 'chart-area';

  /** The value currently rendered in the template (may be animating). */
  displayValue = signal<string>('');

  private readonly cdr = inject(ChangeDetectorRef);
  private readonly zone = inject(NgZone);
  private rafId: number | null = null;

  ngOnInit(): void {
    this.runCounter();
  }

  ngOnChanges(): void {
    this.runCounter();
  }

  private runCounter(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }

    const parsed = parseValue(this.value);
    if (!parsed) {
      this.displayValue.set(this.value);
      return;
    }

    const { prefix, target, decimals, suffix } = parsed;
    const start = performance.now();

    const tick = (now: number): void => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / COUNTER_DURATION, 1);
      const eased = easeOutCubic(progress);
      const current = eased * target;

      // Format with locale-aware thousand separators matching the original style
      const formatted = this.formatNumber(current, decimals);
      this.displayValue.set(`${prefix}${formatted}${suffix}`);
      this.cdr.markForCheck();

      if (progress < 1) {
        this.zone.runOutsideAngular(() => {
          this.rafId = requestAnimationFrame((t) => this.zone.run(() => tick(t)));
        });
      } else {
        this.rafId = null;
      }
    };

    // Start outside Angular zone to avoid unnecessary change-detection cycles,
    // but tick() re-enters the zone explicitly for the signal update.
    this.zone.runOutsideAngular(() => {
      this.rafId = requestAnimationFrame((t) => this.zone.run(() => tick(t)));
    });
  }

  /**
   * Formats a number to the desired decimal places using a narrow no-break
   * space as a thousand separator (matching French locale conventions used
   * in the rest of the app).
   */
  private formatNumber(value: number, decimals: number): string {
    return value.toLocaleString('fr-FR', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }
}
