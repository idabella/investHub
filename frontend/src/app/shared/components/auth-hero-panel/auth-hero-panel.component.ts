import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppIconComponent } from '../app-icon/app-icon.component';
import { I18nService } from '../../../core/services/i18n.service';

@Component({
  selector: 'app-auth-hero-panel',
  standalone: true,
  imports: [RouterLink, AppIconComponent],
  templateUrl: './auth-hero-panel.component.html',
  styleUrl: './auth-hero-panel.component.scss',
})
export class AuthHeroPanelComponent {
  private readonly i18n = inject(I18nService);

  t(key: string): string {
    return this.i18n.t(key);
  }
}
