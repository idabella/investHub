import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { I18nService } from '../../../core/services/i18n.service';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';
import { AuthHeroPanelComponent } from '../../../shared/components/auth-hero-panel/auth-hero-panel.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, AppIconComponent, AuthHeroPanelComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  email = '';
  password = '';
  remember = true;
  loading = signal(false);
  error = signal('');
  readonly i18n = inject(I18nService);

  constructor(
    private readonly auth: AuthService,
    private readonly toast: ToastService,
    private readonly router: Router,
    private readonly route: ActivatedRoute,
  ) {}

  t(key: string): string {
    return this.i18n.t(key);
  }

  submit(): void {
    this.error.set('');
    this.loading.set(true);
    this.auth.login(this.email, this.password).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.toast.success(`Bon retour, ${res.user.name}`);
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
        void this.router.navigateByUrl(returnUrl || this.auth.homeRoute());
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(AuthService.errorMessage(err, 'Impossible de se connecter.'));
      },
    });
  }
}
