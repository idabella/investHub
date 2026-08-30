import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PasswordStrength } from '../../models/register.models';

@Component({
  selector: 'app-password-strength',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="pwd-strength" role="status" [attr.aria-label]="'Robustesse du mot de passe : ' + label">
      <div class="pwd-strength__bars">
        @for (i of bars; track i) {
          <div class="pwd-strength__bar" [class]="'pwd-strength__bar--' + getBarClass(i)"></div>
        }
      </div>
      <span class="pwd-strength__label" [class]="'pwd-strength__label--' + strength.score">
        {{ label }}
      </span>
    </div>

    <ul class="pwd-rules" aria-label="Exigences du mot de passe">
      <li class="pwd-rules__item" [class.pwd-rules__item--ok]="strength.hasMinLength">
        <span class="pwd-rules__dot"></span>
        Au moins 8 caractères
      </li>
      <li class="pwd-rules__item" [class.pwd-rules__item--ok]="strength.hasUppercase">
        <span class="pwd-rules__dot"></span>
        Une majuscule
      </li>
      <li class="pwd-rules__item" [class.pwd-rules__item--ok]="strength.hasLowercase">
        <span class="pwd-rules__dot"></span>
        Une minuscule
      </li>
      <li class="pwd-rules__item" [class.pwd-rules__item--ok]="strength.hasNumber">
        <span class="pwd-rules__dot"></span>
        Un chiffre
      </li>
      <li class="pwd-rules__item" [class.pwd-rules__item--ok]="strength.hasSpecial">
        <span class="pwd-rules__dot"></span>
        Un caractère spécial
      </li>
    </ul>
  `,
  styles: [`
    .pwd-strength {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-top: 0.35rem;
    }

    .pwd-strength__bars {
      display: flex;
      gap: 0.25rem;
      flex: 1;
    }

    .pwd-strength__bar {
      height: 3px;
      flex: 1;
      border-radius: 999px;
      background: var(--border);
      transition: background 0.3s ease;
    }

    .pwd-strength__bar--weak { background: var(--destructive); }
    .pwd-strength__bar--fair { background: var(--warning); }
    .pwd-strength__bar--good { background: var(--status-info); }
    .pwd-strength__bar--strong { background: var(--success); }

    .pwd-strength__label {
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      white-space: nowrap;
      color: var(--muted-foreground);
      transition: color 0.3s ease;
    }

    .pwd-strength__label--1,
    .pwd-strength__label--2 { color: var(--destructive); }
    .pwd-strength__label--3 { color: var(--warning); }
    .pwd-strength__label--4 { color: var(--status-info); }
    .pwd-strength__label--5 { color: var(--success); }

    .pwd-rules {
      list-style: none;
      padding: 0;
      margin: 0.5rem 0 0;
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem 0.85rem;
    }

    .pwd-rules__item {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      font-size: 0.76rem;
      color: var(--muted-foreground);
      transition: color 0.25s ease;
    }

    .pwd-rules__item--ok {
      color: var(--success);
    }

    .pwd-rules__dot {
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: currentColor;
      flex-shrink: 0;
      transition: background 0.25s ease;
    }
  `],
})
export class PasswordStrengthComponent implements OnChanges {
  @Input({ required: true }) strength!: PasswordStrength;

  bars = [1, 2, 3, 4, 5];

  get label(): string {
    const labels = ['', 'Très faible', 'Faible', 'Moyen', 'Bon', 'Fort'];
    return this.strength.score > 0 ? labels[this.strength.score] : '';
  }

  getBarClass(index: number): string {
    if (index > this.strength.score) return '';
    if (this.strength.score <= 2) return 'weak';
    if (this.strength.score === 3) return 'fair';
    if (this.strength.score === 4) return 'good';
    return 'strong';
  }

  ngOnChanges(): void {}
}
