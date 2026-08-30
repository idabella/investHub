import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';
import { CountryLabelComponent } from '../../../shared/components/country-label/country-label.component';
import { ConsultationService } from '../services/consultation.service';
import { ToastService } from '../../../core/services/toast.service';
import { Consultation } from '../models/consultation.model';
import { REPLY_SNIPPETS } from '../../../core/data/mock-data';

@Component({
  selector: 'app-consultation-detail',
  standalone: true,
  imports: [RouterLink, FormsModule, StatusBadgeComponent, AppIconComponent, CountryLabelComponent],
  templateUrl: './consultation-detail.component.html',
  styleUrl: './consultation-detail.component.scss',
})
export class ConsultationDetailComponent implements OnInit {
  consultation = signal<Consultation | null>(null);
  reply = '';
  sending = signal(false);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly consultationService: ConsultationService,
    private readonly toast: ToastService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') ?? '';
    this.consultationService.getById(id).subscribe((c) => this.consultation.set(c));
  }

  insertSnippet(key: keyof typeof REPLY_SNIPPETS): void {
    this.reply += REPLY_SNIPPETS[key];
  }

  saveDraft(): void {
    // no-op in prototype
  }

  sendResponse(): void {
    const text = this.reply.trim();
    if (!text) {
      this.toast.error('Veuillez rédiger une réponse avant l\'envoi.');
      return;
    }
    const c = this.consultation();
    if (!c) return;

    this.sending.set(true);
    this.consultationService.reply(c.id, text).subscribe({
      next: (res) => {
        this.sending.set(false);
        this.toast.success(res.message || 'Réponse envoyée avec succès.');
        this.router.navigate(['/consultations']);
      },
      error: () => {
        this.sending.set(false);
        this.toast.error('Erreur lors de l\'envoi de la réponse.');
      },
    });
  }
}
