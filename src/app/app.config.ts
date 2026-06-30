import { ApplicationConfig, LOCALE_ID, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { registerLocaleData } from '@angular/common';
import localeFr from '@angular/common/locales/fr';
import { provideLucideConfig, provideLucideIcons } from '@lucide/angular';

import { routes } from './app.routes';
import { APP_ICONS } from './core/icons/app-icons';

registerLocaleData(localeFr);

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    { provide: LOCALE_ID, useValue: 'fr-FR' },
    provideLucideConfig({ size: 18, strokeWidth: 2 }),
    provideLucideIcons(...APP_ICONS),
  ],
};
