import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../core/services/i18n.service';
import { AppIconComponent } from '../../shared/components/app-icon/app-icon.component';

@Component({
  selector: 'app-public-footer',
  standalone: true,
  imports: [RouterLink, AppIconComponent],
  templateUrl: './public-footer.component.html',
  styleUrl: './public-footer.component.scss',
})
export class PublicFooterComponent {
  readonly i18n = inject(I18nService);

  t(key: string): string {
    return this.i18n.t(key);
  }
}
