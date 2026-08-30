import { Component, Input } from '@angular/core';
import { LucideDynamicIcon, LucideIconInput } from '@lucide/angular';

@Component({
  selector: 'app-icon',
  standalone: true,
  imports: [LucideDynamicIcon],
  template: `
    <svg
      lucideIcon
      [lucideIcon]="name"
      [size]="size"
      [strokeWidth]="strokeWidth"
      [class]="className"
      aria-hidden="true"
    ></svg>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        flex-shrink: 0;
      }

      svg {
        display: block;
      }
    `,
  ],
})
export class AppIconComponent {
  @Input({ required: true }) name!: LucideIconInput;
  @Input() size: number | string = 18;
  @Input() strokeWidth = 2;
  @Input() className = '';
}
