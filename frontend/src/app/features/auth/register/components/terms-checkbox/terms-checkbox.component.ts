import { Component, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-terms-checkbox',
  standalone: true,
  imports: [],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TermsCheckboxComponent),
      multi: true,
    },
  ],
  template: `
    <label class="terms-checkbox" [class.terms-checkbox--checked]="value">
      <span class="terms-checkbox__box" [class.terms-checkbox__box--checked]="value">
        <input
          id="terms"
          type="checkbox"
          class="terms-checkbox__input"
          [checked]="value"
          [disabled]="disabled"
          (change)="onToggle($event)"
      aria-label="Accepter les conditions générales"
        />
        @if (value) {
          <svg width="11" height="9" viewBox="0 0 11 9" fill="none" aria-hidden="true">
            <path d="M1 4L4 7.5L10 1" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        }
      </span>
      <span class="terms-checkbox__text">
        J’accepte les
        <a href="#" class="terms-checkbox__link" (click)="$event.preventDefault()">conditions d’utilisation</a>
        et la
        <a href="#" class="terms-checkbox__link" (click)="$event.preventDefault()">politique de confidentialité</a>
      </span>
    </label>
  `,
  styles: [`
    .terms-checkbox {
      display: flex;
      align-items: flex-start;
      gap: 0.6rem;
      cursor: pointer;
      user-select: none;
    }

    .terms-checkbox__box {
      position: relative;
      width: 1.1rem;
      height: 1.1rem;
      min-width: 1.1rem;
      border-radius: 0.25rem;
      border: 1.5px solid var(--border);
      background: var(--card);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 1px;
      transition: border-color 0.15s ease, background 0.15s ease;
    }

    .terms-checkbox__box--checked {
      background: var(--primary);
      border-color: var(--primary);
    }

    .terms-checkbox__input {
      position: absolute;
      opacity: 0;
      width: 0;
      height: 0;
      pointer-events: none;
    }

    .terms-checkbox__text {
      font-size: 0.85rem;
      color: var(--muted-foreground);
      line-height: 1.5;
    }

    .terms-checkbox__link {
      color: var(--primary);
      font-weight: 500;
      text-decoration: underline;
      text-underline-offset: 2px;
      transition: opacity 0.15s ease;

      &:hover { opacity: 0.75; }
    }
  `],
})
export class TermsCheckboxComponent implements ControlValueAccessor {
  value = false;
  disabled = false;

  private onChange: (v: boolean) => void = () => {};
  private onTouched: () => void = () => {};

  onToggle(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.value = input.checked;
    this.onChange(this.value);
    this.onTouched();
  }

  writeValue(v: boolean): void {
    this.value = !!v;
  }

  registerOnChange(fn: (v: boolean) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.disabled = disabled;
  }
}
