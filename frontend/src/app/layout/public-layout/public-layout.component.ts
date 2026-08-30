import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PublicNavbarComponent } from '../public-navbar/public-navbar.component';
import { PublicFooterComponent } from '../public-footer/public-footer.component';
import { ChatbotWidgetComponent } from '../../shared/components/chatbot-widget/chatbot-widget.component';

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [RouterOutlet, PublicNavbarComponent, PublicFooterComponent, ChatbotWidgetComponent],
  template: `
    <div class="public-shell">
      <app-public-navbar />
      <main class="public-main">
        <router-outlet />
      </main>
      <app-public-footer />
      <app-chatbot-widget />
    </div>
  `,
  styles: [
    `
      .public-shell {
        min-height: 100vh;
        display: flex;
        flex-direction: column;
        background: var(--background);
      }
      .public-main {
        flex: 1;
      }
    `,
  ],
})
export class PublicLayoutComponent {}
