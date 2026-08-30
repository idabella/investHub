import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { PublicContentService } from '../../../core/services/public-content.service';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { PublicEvent } from '../../../core/models/public-content.model';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [RouterLink, AppIconComponent],
  templateUrl: './event-detail.component.html',
  styleUrl: '../public-page.scss',
})
export class EventDetailComponent implements OnInit {
  event = signal<PublicEvent | null>(null);
  loading = signal(false);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly content: PublicContentService,
    private readonly auth: AuthService,
    private readonly toast: ToastService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.content.getEvent(id).subscribe((e) => this.event.set(e));
  }

  register(): void {
    const e = this.event();
    if (!e) return;
    if (!this.auth.isAuthenticated()) {
      void this.router.navigate(['/auth'], { queryParams: { returnUrl: `/evenements/${e.id}` } });
      this.toast.info('Connectez-vous pour vous inscrire à cet événement.');
      return;
    }
    this.loading.set(true);
    this.content.registerEvent(e.id).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.toast.success(res.message);
      },
      error: (err: HttpErrorResponse) => {
        this.loading.set(false);
        if (err.status === 401) {
          void this.router.navigate(['/auth'], { queryParams: { returnUrl: `/evenements/${e.id}` } });
          return;
        }
        this.toast.error(AuthService.errorMessage(err, 'Inscription impossible.'));
      },
    });
  }
}
