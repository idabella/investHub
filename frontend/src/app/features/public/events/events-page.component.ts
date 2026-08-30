import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PublicContentService } from '../../../core/services/public-content.service';
import { I18nService } from '../../../core/services/i18n.service';
import { EventType, PublicEvent } from '../../../core/models/public-content.model';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';

@Component({
  selector: 'app-events-page',
  standalone: true,
  imports: [FormsModule, RouterLink, AppIconComponent],
  templateUrl: './events-page.component.html',
  styleUrl: '../public-page.scss',
})
export class EventsPageComponent implements OnInit {
  events = signal<PublicEvent[]>([]);
  type: EventType | '' = '';
  from = '';
  readonly i18n = inject(I18nService);

  constructor(private readonly content: PublicContentService) {}

  t(key: string): string {
    return this.i18n.t(key);
  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.content.getEvents(this.type || undefined, this.from || undefined).subscribe((items) => this.events.set(items));
  }

  typeLabel(type: EventType): string {
    const map: Record<EventType, string> = {
      salon: this.i18n.t('pub.events.salons'),
      conference: this.i18n.t('pub.events.conferences'),
      webinar: this.i18n.t('pub.events.webinars'),
    };
    return map[type] || type;
  }
}

