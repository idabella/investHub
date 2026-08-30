import { Component, EventEmitter, Input, Output } from '@angular/core';
import { AppIconComponent } from '../../../../../shared/components/app-icon/app-icon.component';

@Component({
  selector: 'app-success-dialog',
  standalone: true,
  imports: [AppIconComponent],
  template: `
    <div class="success-overlay" role="dialog" aria-modal="true" aria-labelledby="success-title">
      <div class="success-dialog">
        <div class="success-dialog__icon-wrap">
          <div class="success-dialog__icon-bg">
            <app-icon name="check-circle" [size]="40" className="success-dialog__icon" />
          </div>
        </div>

        <h2 id="success-title" class="success-dialog__title">{{ title }}</h2>
        <p class="success-dialog__body">{{ message }}</p>

        <button
          type="button"
          class="btn btn--premium btn--lg success-dialog__btn"
          (click)="onContinue.emit()"
        >
          {{ cta }}
        </button>
      </div>
    </div>
  `,
  styles: [`
    .success-overlay {
      position: fixed;
      inset: 0;
      background: rgb(0 0 0 / 0.45);
      backdrop-filter: blur(4px);
      display: grid;
      place-items: center;
      z-index: 1000;
      padding: 1rem;
      animation: fade-in 0.25s ease;
    }

    .success-dialog {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: calc(var(--radius) * 2);
      padding: 2.5rem 2rem;
      max-width: 22rem;
      width: 100%;
      text-align: center;
      box-shadow: 0 24px 60px rgb(64 69 74 / 0.18);
      animation: slide-up 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes slide-up {
      from { opacity: 0; transform: translateY(24px) scale(0.97); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }

    .success-dialog__icon-wrap {
      display: flex;
      justify-content: center;
      margin-bottom: 1.5rem;
    }

    .success-dialog__icon-bg {
      width: 5rem;
      height: 5rem;
      border-radius: 50%;
      background: color-mix(in srgb, var(--success) 12%, var(--card));
      border: 1px solid color-mix(in srgb, var(--success) 22%, var(--border));
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .success-dialog__icon {
      color: var(--success);
    }

    .success-dialog__title {
      font-size: 1.4rem;
      margin-bottom: 0.6rem;
    }

    .success-dialog__body {
      color: var(--muted-foreground);
      font-size: 0.9rem;
      line-height: 1.65;
      margin: 0 0 1.75rem;
    }

    .success-dialog__btn {
      width: 100%;
    }
  `],
})
export class SuccessDialogComponent {
  @Input() title = 'Compte créé';
  @Input() message = 'Votre compte a été créé. Vous pouvez vous connecter.';
  @Input() cta = 'Se connecter';
  @Output() onContinue = new EventEmitter<void>();
}
