import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';

@Component({
  selector: 'app-role-workspace',
  standalone: true,
  imports: [RouterLink, AppIconComponent],
  template: `
    <div class="pub">
      <header class="pub-hero">
        <div class="pub-wrap">
          <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.5rem">
            <span class="pub-badge" style="background:rgba(231,194,122,0.15);color:var(--color-brand);padding:0.25rem 0.75rem;border-radius:999px;font-size:0.8rem;font-weight:600">
              Rôle : {{ auth.role() }}
            </span>
          </div>
          <h1>{{ title }}</h1>
          <p>
            Bienvenue dans votre espace dédié <strong>{{ auth.userName() }}</strong>. Suivez vos activités, explorez les opportunités d'investissement et développez vos partenariats en Tunisie.
          </p>
        </div>
      </header>
      <div class="pub-wrap">
        <div class="pub-grid pub-grid--3" style="margin-bottom: 2rem">
          <article class="pub-card">
            <div class="pub-card__body">
              <div style="display:flex;align-items:center;gap:0.6rem;color:var(--color-brand);margin-bottom:0.5rem">
                <app-icon name="briefcase" [size]="20" />
                <h3 style="margin:0;font-size:1.05rem">Opportunités</h3>
              </div>
              <p class="pub-muted">Consultez les 2 500+ opportunités d'investissement vérifiées et téléchargez les fiches projets.</p>
              <a routerLink="/" fragment="opportunities" class="btn btn--outline btn--sm" style="margin-top:0.75rem">Explorer</a>
            </div>
          </article>
          <article class="pub-card">
            <div class="pub-card__body">
              <div style="display:flex;align-items:center;gap:0.6rem;color:#5f8f76;margin-bottom:0.5rem">
                <app-icon name="calendar" [size]="20" />
                <h3 style="margin:0;font-size:1.05rem">Événements</h3>
              </div>
              <p class="pub-muted">Inscrivez-vous aux salons professionnels, webinaires et forums d'investissement économique.</p>
              <a routerLink="/evenements" class="btn btn--outline btn--sm" style="margin-top:0.75rem">Voir l'agenda</a>
            </div>
          </article>
          <article class="pub-card">
            <div class="pub-card__body">
              <div style="display:flex;align-items:center;gap:0.6rem;color:#6b7fa8;margin-bottom:0.5rem">
                <app-icon name="messages-square" [size]="20" />
                <h3 style="margin:0;font-size:1.05rem">Experts & Conseil</h3>
              </div>
              <p class="pub-muted">Prenez rendez-vous avec un expert certifié (juridique, fiscal, finance d'entreprise).</p>
              <a routerLink="/investir-en-tunisie" class="btn btn--outline btn--sm" style="margin-top:0.75rem">Guide & FAQ</a>
            </div>
          </article>
        </div>

        <article class="pub-card">
          <div class="pub-card__body" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem">
            <div>
              <h3 style="margin:0 0 0.35rem 0">Session active</h3>
              <p class="pub-muted" style="margin:0">Connecté avec l'adresse : {{ auth.userEmail() || 'Compte actif' }}</p>
            </div>
            <div style="display:flex;gap:0.75rem;flex-wrap:wrap">
              <a routerLink="/" class="btn btn--premium">Retourner à l'accueil</a>
              <button type="button" class="btn btn--ghost" (click)="logout()">
                <app-icon name="log-out" [size]="16" /> Déconnexion
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  `,
  styleUrl: '../public-page.scss',
})
export class RoleWorkspaceComponent {
  title = 'Espace';

  constructor(
    readonly auth: AuthService,
    route: ActivatedRoute,
  ) {
    const ws = route.snapshot.data['workspace'];
    this.title =
      ws === 'investor'
        ? 'Espace investisseur'
        : ws === 'partner'
          ? 'Espace partenaire'
          : 'Espace société internationale';
  }

  logout(): void {
    this.auth.logout();
    location.assign('/');
  }
}
