import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { I18nService } from '../../../core/services/i18n.service';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [FormsModule, RouterLink, AppIconComponent],
  templateUrl: './reset-password.component.html',
  styleUrl: '../forgot-password/forgot-password.component.scss',
})
export class ResetPasswordComponent implements OnInit {
  token = '';
  password = '';
  confirm = '';
  checking = signal(true);
  tokenError = signal('');
  formError = signal('');
  loading = signal(false);
  readonly i18n = inject(I18nService);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly auth: AuthService,
    private readonly toast: ToastService,
  ) {}

  t(key: string): string {
    return this.i18n.t(key);
  }

  ngOnInit(): void {
    this.token = this.route.snapshot.queryParamMap.get('token') ?? '';
    if (!this.token) {
      this.checking.set(false);
      this.tokenError.set('Lien de réinitialisation manquant ou invalide.');
      return;
    }
    this.auth.validateResetToken(this.token).subscribe({
      next: () => this.checking.set(false),
      error: (err) => {
        this.checking.set(false);
        this.tokenError.set(AuthService.errorMessage(err, 'Ce lien de réinitialisation a expiré.'));
      },
    });
  }

  submit(): void {
    this.formError.set('');
    if (this.password.length < 8) {
      this.formError.set('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }
    if (this.password !== this.confirm) {
      this.formError.set('Les mots de passe ne correspondent pas.');
      return;
    }
    this.loading.set(true);
    this.auth.confirmPasswordReset(this.token, this.password).subscribe({
      next: () => {
        this.loading.set(false);
        this.toast.success('Mot de passe mis à jour. Vous pouvez vous connecter.');
        void this.router.navigate(['/auth']);
      },
      error: (err) => {
        this.loading.set(false);
        this.formError.set(AuthService.errorMessage(err, 'Impossible de réinitialiser le mot de passe.'));
      },
    });
  }
}
