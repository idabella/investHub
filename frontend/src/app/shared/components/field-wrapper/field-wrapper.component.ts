import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-field-wrapper',
  standalone: true,
  template: `
    <div class="field">
      <label [for]="forId" class="field__label">{{ label }}</label>
      <ng-content></ng-content>
    </div>
  `,
  styles: [
    `
      .field { display: flex; flex-direction: column; gap: 0.4rem; }
      .field__label {
        font-size: 0.68rem;
        font-weight: 600;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--muted-foreground);
      }
    `,
  ],
})
export class FieldWrapperComponent {
  @Input({ required: true }) label!: string;
  @Input() forId = '';
}
