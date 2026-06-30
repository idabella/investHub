import { Component } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';
import { AppIconComponent } from '../app-icon/app-icon.component';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [AppIconComponent],
  template: `
    <div class="toast-container" aria-live="polite">
      @for (toast of toastService.toasts(); track toast.id) {
        <div class="toast toast--{{ toast.type }}" (click)="toastService.dismiss(toast.id)">
          @if (toast.type === 'success') {
            <app-icon name="check-circle" [size]="18"></app-icon>
          } @else if (toast.type === 'error') {
            <app-icon name="circle-alert" [size]="18"></app-icon>
          } @else {
            <app-icon name="bell" [size]="18"></app-icon>
          }
          <span>{{ toast.message }}</span>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .toast-container {
        position: fixed;
        top: 1rem;
        right: 1rem;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        max-width: 24rem;
      }
      .toast {
        display: flex;
        align-items: flex-start;
        gap: 0.65rem;
        padding: 0.85rem 1rem;
        border-radius: var(--radius);
        background: var(--card);
        border: 1px solid var(--border);
        box-shadow: var(--shadow-elegant);
        animation: slide-in 0.25s ease;
        cursor: pointer;
        font-size: 0.9rem;
      }
      .toast--success {
        border-left: 3px solid var(--success);
        color: var(--success);
      }
      .toast--error {
        border-left: 3px solid var(--destructive);
        color: var(--destructive);
      }
      .toast--info {
        border-left: 3px solid var(--info);
        color: var(--info);
      }
      .toast span {
        color: var(--foreground);
      }
    `,
  ],
})
export class ToastContainerComponent {
  constructor(readonly toastService: ToastService) {}
}
