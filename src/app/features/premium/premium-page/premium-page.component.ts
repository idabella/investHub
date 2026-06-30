import { Component } from '@angular/core';
import { PREMIUM_FEATURES } from '../../../core/data/mock-data';
import { ToastService } from '../../../core/services/toast.service';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';
import { AppIconName } from '../../../core/icons/app-icons';

@Component({
  selector: 'app-premium-page',
  standalone: true,
  imports: [AppIconComponent],
  templateUrl: './premium-page.component.html',
  styleUrl: './premium-page.component.scss',
})
export class PremiumPageComponent {
  readonly features = PREMIUM_FEATURES;

  constructor(private readonly toast: ToastService) {}

  onAction(feature: (typeof PREMIUM_FEATURES)[number]): void {
    if (feature.status === 'available') {
      this.toast.success(`Mise à niveau vers « ${feature.title} » initiée.`);
    }
  }

  iconName(feature: (typeof PREMIUM_FEATURES)[number]): AppIconName {
    return feature.icon as AppIconName;
  }
}
