import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopBarComponent } from '../topbar/topbar.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, TopBarComponent],
  template: `
    <div class="app-shell">
      <div class="app-frame">
        <app-topbar></app-topbar>
        <main class="app-main">
          <div class="app-content">
            <router-outlet></router-outlet>
          </div>
        </main>
      </div>
    </div>
  `,
  styles: [
    `
      .app-shell {
        min-height: 100vh;
        background: var(--background);
      }
      .app-frame {
        margin-left: var(--sidebar-current-width);
        min-width: 0;
        width: calc(100% - var(--sidebar-current-width));
        transition: margin-left 0.25s ease, width 0.25s ease;
      }
      .app-main {
        min-height: calc(100vh - var(--topbar-height));
      }
      .app-content {
        max-width: 80rem;
        margin: 0 auto;
        padding: 1.5rem;
        animation: fade-in 0.25s ease;
      }
      @media (max-width: 767px) {
        .app-frame {
          margin-left: 0;
          width: 100%;
        }
      }
    `,
  ],
})
export class AppLayoutComponent {}
