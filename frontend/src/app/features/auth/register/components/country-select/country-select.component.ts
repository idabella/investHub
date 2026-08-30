import { Component, forwardRef, OnInit } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Country } from '../../models/register.models';
import { CountryService } from '../../services/country.service';
import { AppIconComponent } from '../../../../../shared/components/app-icon/app-icon.component';

@Component({
  selector: 'app-country-select',
  standalone: true,
  imports: [CommonModule, AppIconComponent],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CountrySelectComponent),
      multi: true,
    },
  ],
  template: `
    <div class="country-select" [class.country-select--open]="open">
      <button
        type="button"
        class="country-select__trigger input"
        [class.country-select__trigger--filled]="selectedCountry"
        (click)="toggle()"
        [attr.aria-expanded]="open"
        aria-haspopup="listbox"
      >
        <span class="country-select__value">
          @if (selectedCountry) {
            {{ selectedCountry.name }}
          } @else {
            <span class="country-select__placeholder">Select a country</span>
          }
        </span>
        <app-icon
          name="chevron-down"
          [size]="16"
          className="country-select__chevron"
          [class.country-select__chevron--open]="open"
        />
      </button>

      @if (open) {
        <div class="country-select__dropdown" role="listbox" aria-label="Countries">
          @for (country of countries; track country.code) {
            <button
              type="button"
              class="country-select__option"
              [class.country-select__option--selected]="value === country.code"
              role="option"
              [attr.aria-selected]="value === country.code"
              (click)="select(country)"
            >
              {{ country.name }}
              @if (value === country.code) {
                <app-icon name="check" [size]="14" />
              }
            </button>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .country-select {
      position: relative;
    }

    .country-select__trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      text-align: left;
      background: var(--card);
    }

    .country-select__placeholder {
      color: color-mix(in srgb, var(--muted-foreground) 55%, var(--background));
    }

    .country-select__chevron {
      color: var(--muted-foreground);
      transition: transform 0.2s ease;
      flex-shrink: 0;
    }

    .country-select__chevron--open {
      transform: rotate(180deg);
    }

    .country-select__dropdown {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      right: 0;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      box-shadow: var(--shadow-elegant);
      z-index: 100;
      max-height: 14rem;
      overflow-y: auto;
      animation: fade-in 0.15s ease;
    }

    .country-select__option {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0.6rem 0.85rem;
      border: none;
      background: none;
      cursor: pointer;
      font-size: 0.88rem;
      color: var(--foreground);
      text-align: left;
      transition: background 0.15s ease;

      &:hover {
        background: var(--muted);
      }
    }

    .country-select__option--selected {
      color: var(--primary);
      font-weight: 600;
    }
  `],
})
export class CountrySelectComponent implements ControlValueAccessor, OnInit {
  countries: Country[] = [];
  value: string | null = null;
  open = false;
  disabled = false;

  private onChange: (v: string | null) => void = () => {};
  private onTouched: () => void = () => {};

  constructor(private readonly countryService: CountryService) {}

  ngOnInit(): void {
    this.countryService.getAll().subscribe((c) => (this.countries = c));
    // Close on outside click
    document.addEventListener('click', this.onOutsideClick);
  }

  ngOnDestroy(): void {
    document.removeEventListener('click', this.onOutsideClick);
  }

  private onOutsideClick = (e: MouseEvent): void => {
    const target = e.target as HTMLElement;
    if (!target.closest('app-country-select')) {
      this.open = false;
    }
  };

  get selectedCountry(): Country | undefined {
    return this.countries.find((c) => c.code === this.value);
  }

  toggle(): void {
    if (!this.disabled) this.open = !this.open;
  }

  select(country: Country): void {
    this.value = country.code;
    this.onChange(this.value);
    this.onTouched();
    this.open = false;
  }

  writeValue(v: string | null): void {
    this.value = v;
  }

  registerOnChange(fn: (v: string | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.disabled = disabled;
  }
}
