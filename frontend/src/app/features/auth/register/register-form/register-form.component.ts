import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';

import { AppIconComponent } from '../../../../shared/components/app-icon/app-icon.component';
import { AuthHeroPanelComponent } from '../../../../shared/components/auth-hero-panel/auth-hero-panel.component';
import { CountrySelectComponent } from '../components/country-select/country-select.component';
import { SectorSelectComponent } from '../components/sector-select/sector-select.component';
import { PasswordStrengthComponent } from '../components/password-strength/password-strength.component';
import { TermsCheckboxComponent } from '../components/terms-checkbox/terms-checkbox.component';
import { SuccessDialogComponent } from '../components/success-dialog/success-dialog.component';

import { AuthService } from '../../../../core/services/auth.service';
import { I18nService } from '../../../../core/services/i18n.service';
import { Role, PasswordStrength, RegisterRequest } from '../models/register.models';


/* ─── Validators ───────────────────────────────────────────────────── */
const confirmPasswordValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const pw = group.get('password')?.value;
  const cpw = group.get('confirmPassword')?.value;
  return pw && cpw && pw !== cpw ? { passwordMismatch: true } : null;
};

function computeStrength(pw: string): PasswordStrength {
  return {
    score:
      (pw.length >= 8 ? 1 : 0) +
      (/[A-Z]/.test(pw) ? 1 : 0) +
      (/[a-z]/.test(pw) ? 1 : 0) +
      (/\d/.test(pw) ? 1 : 0) +
      (/[^A-Za-z0-9]/.test(pw) ? 1 : 0),
    hasMinLength: pw.length >= 8,
    hasUppercase: /[A-Z]/.test(pw),
    hasLowercase: /[a-z]/.test(pw),
    hasNumber: /\d/.test(pw),
    hasSpecial: /[^A-Za-z0-9]/.test(pw),
  };
}

const ROLE_LABELS: Record<Role, string> = {
  investor: 'Investisseur',
  expert: 'Expert',
  'local-partner': 'Partenaire local',
  'international-company': 'Société internationale',
};

@Component({
  selector: 'app-register-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    AppIconComponent,
    AuthHeroPanelComponent,
    CountrySelectComponent,
    SectorSelectComponent,
    PasswordStrengthComponent,
    TermsCheckboxComponent,
    SuccessDialogComponent,
  ],
  templateUrl: './register-form.component.html',
  styleUrl: './register-form.component.scss',
})
export class RegisterFormComponent implements OnInit, OnDestroy {
  role: Role = 'investor';
  form!: FormGroup;
  loading = signal(false);
  showSuccess = signal(false);
  successPending = signal(false);
  successMessage = signal('');
  apiError = signal('');
  showPassword = signal(false);
  showConfirm = signal(false);
  passwordStrength = signal<PasswordStrength>({
    score: 0,
    hasMinLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasNumber: false,
    hasSpecial: false,
  });

  private readonly destroy$ = new Subject<void>();
  readonly i18n = inject(I18nService);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly fb: FormBuilder,
    private readonly auth: AuthService,
  ) {}

  t(key: string): string {
    return this.i18n.t(key);
  }

  ngOnInit(): void {
    const queryRole = this.route.snapshot.queryParamMap.get('role') as Role | null;
    if (queryRole && ROLE_LABELS[queryRole]) {
      this.role = queryRole;
    } else {
      // Redirect back if role is missing/invalid
      this.router.navigate(['/register']);
      return;
    }

    this.buildForm();

    // Live password strength
    this.form
      .get('password')!
      .valueChanges.pipe(takeUntil(this.destroy$))
      .subscribe((pw: string) => this.passwordStrength.set(computeStrength(pw ?? '')));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get roleLabel(): string {
    return this.i18n.t(`auth.role.${this.role}.title`);
  }

  get isInvestor(): boolean { return this.role === 'investor'; }
  get isExpert(): boolean { return this.role === 'expert'; }
  get isLocalPartner(): boolean { return this.role === 'local-partner'; }
  get isInternationalCompany(): boolean { return this.role === 'international-company'; }


  /* ── Form builder ── */
  private buildForm(): void {
    this.form = this.fb.group(
      {
        firstName: ['', [Validators.required, Validators.minLength(2)]],
        lastName: ['', [Validators.required, Validators.minLength(2)]],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(8)]],
        confirmPassword: ['', Validators.required],
        terms: [false, Validators.requiredTrue],

        // Role-specific (conditionally required)
        country: [null],
        interestedSectors: [[]],
        speciality: [''],
        region: [''],
        companyName: [''],
        businessSector: [null],
      },
      { validators: confirmPasswordValidator },
    );

    this.applyRoleValidators();
  }

  private applyRoleValidators(): void {
    const req = Validators.required;

    if (this.isInvestor) {
      this.form.get('country')!.addValidators(req);
      this.form.get('interestedSectors')!.addValidators([req, Validators.minLength(1)]);
    }

    if (this.isExpert) {
      this.form.get('country')!.addValidators(req);
      this.form.get('speciality')!.addValidators([req, Validators.minLength(2)]);
      this.form.get('region')!.addValidators([req, Validators.minLength(2)]);
    }

    if (this.isLocalPartner) {
      this.form.get('companyName')!.addValidators([req, Validators.minLength(2)]);
      this.form.get('region')!.addValidators([req, Validators.minLength(2)]);
      this.form.get('businessSector')!.addValidators(req);
    }

    if (this.isInternationalCompany) {
      this.form.get('companyName')!.addValidators([req, Validators.minLength(2)]);
      this.form.get('country')!.addValidators(req);
      this.form.get('businessSector')!.addValidators(req);
    }

    this.form.updateValueAndValidity();
  }

  /* ── Helpers ── */
  hasError(controlName: string, error: string): boolean {
    const ctrl = this.form.get(controlName);
    return !!(ctrl?.touched && ctrl?.hasError(error));
  }

  isTouched(controlName: string): boolean {
    return !!this.form.get(controlName)?.touched;
  }

  hasFormError(error: string): boolean {
    return !!(this.form.touched && this.form.hasError(error));
  }

  /* ── Submit ── */
  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.loading()) return;

    const v = this.form.value;
    const payload: RegisterRequest = {
      role: this.role,
      firstName: v.firstName,
      lastName: v.lastName,
      email: v.email,
      password: v.password,
      ...(this.isInvestor && { country: v.country, interestedSectors: v.interestedSectors }),
      ...(this.isExpert && { country: v.country, speciality: v.speciality, region: v.region }),
      ...(this.isLocalPartner && {
        companyName: v.companyName,
        businessSector: Array.isArray(v.businessSector) ? v.businessSector[0] : v.businessSector,
        region: v.region,
      }),
      ...(this.isInternationalCompany && {
        companyName: v.companyName,
        country: v.country,
        businessSector: Array.isArray(v.businessSector) ? v.businessSector[0] : v.businessSector,
      }),
    };

    this.loading.set(true);
    this.apiError.set('');
    this.auth.register(payload).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.successPending.set(res.status === 'PENDING');
        this.successMessage.set(
          res.message ??
            (res.status === 'PENDING'
              ? 'Votre demande a été transmise. Un administrateur validera votre compte.'
              : 'Votre compte a été créé. Vous pouvez vous connecter.'),
        );
        this.showSuccess.set(true);
      },
      error: (err) => {
        this.loading.set(false);
        this.apiError.set(AuthService.errorMessage(err, 'Inscription impossible.'));
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/register']);
  }

  onSuccessContinue(): void {
    if (this.successPending()) {
      this.router.navigate(['/']);
      return;
    }
    this.router.navigate(['/auth']);
  }

  togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  toggleConfirm(): void {
    this.showConfirm.update((v) => !v);
  }
}
