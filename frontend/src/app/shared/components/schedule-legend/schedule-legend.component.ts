import { Component, Input } from '@angular/core';
import { SLOT_STATE_LABELS, SlotState } from '../../../features/calendar/models/schedule.model';

@Component({
  selector: 'app-schedule-legend',
  standalone: true,
  template: `
    <div class="legend">
      @for (item of items; track item.state) {
        <div class="legend__item">
          <span class="legend__swatch legend__swatch--{{ item.state }}"></span>
          <span>{{ item.label }}</span>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .legend { display: flex; flex-wrap: wrap; gap: 1rem; font-size: 0.8rem; color: var(--muted-foreground); }
      .legend__item { display: flex; align-items: center; gap: 0.4rem; }
      .legend__swatch { width: 1rem; height: 1rem; border-radius: 0.25rem; }
      .legend__swatch--available { background: color-mix(in oklch, var(--success) 25%, white); border: 1px solid var(--success); }
      .legend__swatch--booked { background: var(--gradient-primary); }
      .legend__swatch--blocked { background: var(--muted); }
      .legend__swatch--free { background: transparent; border: 1px dashed var(--border); }
    `,
  ],
})
export class ScheduleLegendComponent {
  @Input() compact = false;

  readonly items = (['available', 'booked', 'blocked', 'free'] as SlotState[]).map((state) => ({
    state,
    label: SLOT_STATE_LABELS[state],
  }));
}
