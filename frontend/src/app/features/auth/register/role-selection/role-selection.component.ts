import { Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AppIconComponent } from '../../../../shared/components/app-icon/app-icon.component';
import { AuthHeroPanelComponent } from '../../../../shared/components/auth-hero-panel/auth-hero-panel.component';
import { Role, RoleCard } from '../models/register.models';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../../../core/services/i18n.service';

@Component({
  selector: 'app-role-selection',
  standalone: true,
  imports: [AppIconComponent, RouterLink, AuthHeroPanelComponent],
  templateUrl: './role-selection.component.html',
  styleUrl: './role-selection.component.scss',
})
export class RoleSelectionComponent {
  private readonly router = inject(Router);
  readonly i18n = inject(I18nService);

  selectedRole: Role | null = null;

  readonly roles = computed<RoleCard[]>(() => {
    const t = (k: string) => this.i18n.t(k);
    return [
      {
        id: 'investor',
        icon: 'trending-up',
        title: t('auth.role.investor.title'),
        description: t('auth.role.investor.desc'),
      },
      {
        id: 'expert',
        icon: 'briefcase',
        title: t('auth.role.expert.title'),
        description: t('auth.role.expert.desc'),
      },
      {
        id: 'local-partner',
        icon: 'handshake',
        title: t('auth.role.partner.title'),
        description: t('auth.role.partner.desc'),
      },
      {
        id: 'international-company',
        icon: 'building-2',
        title: t('auth.role.company.title'),
        description: t('auth.role.company.desc'),
      },
    ];
  });

  t(key: string): string {
    return this.i18n.t(key);
  }

  selectRole(role: Role): void {
    this.selectedRole = role;
    this.router.navigate(['/register/form'], { queryParams: { role } });
  }

  continue(): void {
    if (!this.selectedRole) return;
    this.router.navigate(['/register/form'], {
      queryParams: { role: this.selectedRole },
    });
  }
}

