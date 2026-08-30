import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { FieldWrapperComponent } from '../../../shared/components/field-wrapper/field-wrapper.component';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';
import { ToastService } from '../../../core/services/toast.service';
import { I18nService, Lang } from '../../../core/services/i18n.service';
import { ACTIVE_SESSIONS } from '../../../core/data/mock-data';

const SETTINGS_STORAGE_KEY = 'investhub-settings';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [FormsModule, PageHeaderComponent, FieldWrapperComponent, AppIconComponent],
  templateUrl: './settings-page.component.html',
  styleUrl: './settings-page.component.scss',
})
export class SettingsPageComponent implements OnInit {
  tab = signal<'general' | 'notifications' | 'security'>('general');
  saving = signal(false);
  hasUnsavedChanges = signal(false);
  saveStatus = signal<'idle' | 'unsaved' | 'saving' | 'saved'>('idle');

  language: Lang = 'fr';
  timezone = 'Tunis';
  theme = 'Clair Émeraude Prestige';
  currency = 'EUR';

  notifications = {
    newConsultation: true,
    appointmentReminders: true,
    paymentReceived: true,
    weeklyDigest: false,
    productUpdates: false,
  };

  passwordCurrent = '';
  passwordNew = '';
  passwordConfirm = '';

  readonly sessions = ACTIVE_SESSIONS;
  readonly i18n = inject(I18nService);

  constructor(private readonly toast: ToastService) {}

  t(key: string): string {
    return this.i18n.t(key);
  }

  ngOnInit(): void {
    this.language = this.i18n.lang();
    this.loadPersistedSettings();
  }

  setTab(tab: 'general' | 'notifications' | 'security'): void {
    this.tab.set(tab);
  }

  onLanguageChange(lang: string): void {
    const validLang = (lang === 'ar' || lang === 'en' || lang === 'fr') ? lang as Lang : 'fr';
    this.language = validLang;
    this.markUnsaved();
  }

  onFieldChange(): void {
    this.markUnsaved();
  }

  toggleNotification(key: keyof typeof this.notifications): void {
    this.notifications[key] = !this.notifications[key];
    this.markUnsaved();
  }

  markUnsaved(): void {
    this.hasUnsavedChanges.set(true);
    this.saveStatus.set('unsaved');
  }

  saveExplicitly(): void {
    this.saving.set(true);
    this.saveStatus.set('saving');
    this.persistSettings();
    this.i18n.setLang(this.language);

    setTimeout(() => {
      this.saving.set(false);
      this.hasUnsavedChanges.set(false);
      this.saveStatus.set('saved');
      this.toast.success(this.t('set.save_success'));
      setTimeout(() => {
        if (this.saveStatus() === 'saved') {
          this.saveStatus.set('idle');
        }
      }, 3500);
    }, 400);
  }

  private persistSettings(): void {
    try {
      const data = {
        language: this.language,
        timezone: this.timezone,
        theme: this.theme,
        currency: this.currency,
        notifications: this.notifications,
      };
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore
    }
  }

  private loadPersistedSettings(): void {
    try {
      const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.language) this.language = parsed.language;
        if (parsed.timezone) this.timezone = parsed.timezone;
        if (parsed.theme) this.theme = parsed.theme;
        if (parsed.currency) this.currency = parsed.currency;
        if (parsed.notifications) Object.assign(this.notifications, parsed.notifications);
      }
    } catch {
      // ignore
    }
  }

  updatePassword(): void {
    this.toast.success(this.t('auth.reset.success') || 'Mot de passe mis à jour avec succès.');
    this.passwordCurrent = '';
    this.passwordNew = '';
    this.passwordConfirm = '';
  }

  revokeSession(id: string): void {
    this.toast.success('Session révoquée avec succès.');
  }
}


