import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { FieldWrapperComponent } from '../../../shared/components/field-wrapper/field-wrapper.component';
import { ToastService } from '../../../core/services/toast.service';
import { ACTIVE_SESSIONS } from '../../../core/data/mock-data';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [FormsModule, PageHeaderComponent, FieldWrapperComponent],
  templateUrl: './settings-page.component.html',
  styleUrl: './settings-page.component.scss',
})
export class SettingsPageComponent {
  tab = signal<'general' | 'notifications' | 'security'>('general');

  language = 'Français';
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

  constructor(private readonly toast: ToastService) {}

  setTab(tab: 'general' | 'notifications' | 'security'): void {
    this.tab.set(tab);
  }

  toggleNotification(key: keyof typeof this.notifications): void {
    this.notifications[key] = !this.notifications[key];
    const labels: Record<keyof typeof this.notifications, string> = {
      newConsultation: 'Nouvelle consultation reçue',
      appointmentReminders: 'Rappels de rendez-vous',
      paymentReceived: 'Paiement reçu',
      weeklyDigest: 'Résumé hebdomadaire',
      productUpdates: 'Actualités produit',
    };
    const state = this.notifications[key] ? 'activée' : 'désactivée';
    this.toast.info(`Notification « ${labels[key]} » ${state}.`);
  }

  updatePassword(): void {
    this.toast.success('Mot de passe mis à jour avec succès.');
    this.passwordCurrent = '';
    this.passwordNew = '';
    this.passwordConfirm = '';
  }

  revokeSession(id: string): void {
    this.toast.success('Session révoquée avec succès.');
  }
}
