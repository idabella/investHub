import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { FieldWrapperComponent } from '../../../shared/components/field-wrapper/field-wrapper.component';
import { CurrencyFormatPipe } from '../../../shared/pipes/format.pipes';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';
import { ProfileService } from '../services/profile.service';
import { ToastService } from '../../../core/services/toast.service';
import { I18nService } from '../../../core/services/i18n.service';
import { Expert } from '../models/expert.model';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [FormsModule, PageHeaderComponent, FieldWrapperComponent, CurrencyFormatPipe, AppIconComponent],
  templateUrl: './profile-page.component.html',
  styleUrl: './profile-page.component.scss',
})
export class ProfilePageComponent implements OnInit {
  tab = signal<'edit' | 'preview'>('edit');
  form = signal<Expert | null>(null);
  saving = signal(false);
  hasUnsavedChanges = signal(false);
  saveStatus = signal<'idle' | 'unsaved' | 'saving' | 'saved'>('idle');

  readonly i18n = inject(I18nService);

  constructor(
    private readonly profileService: ProfileService,
    private readonly toast: ToastService,
  ) {}

  t(key: string): string {
    return this.i18n.t(key);
  }

  ngOnInit(): void {
    this.profileService.getExpert().subscribe((e) => this.form.set({ ...e, expertiseTags: [...e.expertiseTags] }));
  }

  setTab(tab: 'edit' | 'preview'): void {
    this.tab.set(tab);
  }

  updateField<K extends keyof Expert>(key: K, value: Expert[K]): void {
    const current = this.form();
    if (!current) return;
    this.form.set({ ...current, [key]: value });
    this.hasUnsavedChanges.set(true);
    this.saveStatus.set('unsaved');
  }

  save(): void {
    const data = this.form();
    if (!data) return;
    this.saving.set(true);
    this.saveStatus.set('saving');
    this.profileService.updateExpert(data).subscribe({
      next: () => {
        this.saving.set(false);
        this.hasUnsavedChanges.set(false);
        this.saveStatus.set('saved');
        this.toast.success(this.t('set.save_success'));
        setTimeout(() => {
          if (this.saveStatus() === 'saved') {
            this.saveStatus.set('idle');
          }
        }, 3500);
      },
      error: () => {
        this.saving.set(false);
        this.saveStatus.set('idle');
        this.toast.error('Erreur lors de la sauvegarde du profil.');
      },
    });
  }

  cancel(): void {
    this.profileService.resetExpert();
    this.profileService.getExpert().subscribe((e) => this.form.set({ ...e, expertiseTags: [...e.expertiseTags] }));
  }

  initials(): string {
    const f = this.form();
    if (!f) return '';
    return `${f.firstName[0]}${f.lastName[0]}`.toUpperCase();
  }
}

