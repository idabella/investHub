import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found">
      <h1>404</h1>
      <p>La page demandée est introuvable.</p>
      <a routerLink="/dashboard" class="btn btn--premium">Retour au tableau de bord</a>
    </div>
  `,
  styles: [
    `
      .not-found {
        min-height: 60vh;
        display: grid;
        place-items: center;
        text-align: center;
        gap: 0.75rem;
      }
      h1 {
        font-size: 4rem;
        color: var(--primary);
      }
      p {
        color: var(--muted-foreground);
      }
    `,
  ],
})
export class NotFoundComponent {}
