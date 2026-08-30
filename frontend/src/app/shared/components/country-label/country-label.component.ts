import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';
import { countryFlagIconClass } from '../../utils/country-flag.util';

export type CountryLabelSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-country-label',
  standalone: true,
  imports: [NgClass],
  template: `
    <span
      class="country-label"
      [class.country-label--sm]="size === 'sm'"
      [class.country-label--md]="size === 'md'"
      [class.country-label--lg]="size === 'lg'"
    >
      <span
        class="fi country-label__flag"
        [ngClass]="flagIconClass"
        role="img"
        [attr.aria-label]="country"
      ></span>
      @if (showName) {
        <span class="country-label__name">{{ country }}</span>
      }
    </span>
  `,
  styleUrl: './country-label.component.scss',
})
export class CountryLabelComponent {
  @Input({ required: true }) country!: string;
  @Input({ required: true }) countryCode!: string;
  @Input() showName = true;
  @Input() size: CountryLabelSize = 'md';

  get flagIconClass(): string {
    return countryFlagIconClass(this.countryCode);
  }
}
