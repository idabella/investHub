import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { AuthService } from '../../../core/services/auth.service';
import { I18nService } from '../../../core/services/i18n.service';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormsModule, RouterLink, AppIconComponent],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss',
})
export class ForgotPasswordComponent {
  email = '';
  sent = signal(false);
  loading = signal(false);
  generatedResetLink = signal<string | null>(null);
  generatedToken = signal<string | null>(null);
  readonly i18n = inject(I18nService);

  constructor(
    private readonly router: Router,
    private readonly auth: AuthService,
  ) {}

  t(key: string): string {
    return this.i18n.t(key);
  }

  submit(): void {
    if (!this.email || this.loading()) return;
    this.loading.set(true);
    this.auth.requestPasswordReset(this.email).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.sent.set(true);
        if (res.resetLink) {
          this.generatedResetLink.set(res.resetLink);
        }
        if (res.resetToken) {
          this.generatedToken.set(res.resetToken);
        }
      },
      error: () => {
        this.loading.set(false);
        this.sent.set(true);
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/auth']);
  }
}
