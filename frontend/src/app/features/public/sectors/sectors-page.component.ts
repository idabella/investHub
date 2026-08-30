import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PublicContentService } from '../../../core/services/public-content.service';
import { I18nService } from '../../../core/services/i18n.service';
import { PublicSector } from '../../../core/models/public-content.model';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';
import { LucideIconInput } from '@lucide/angular';

@Component({
  selector: 'app-sectors-page',
  standalone: true,
  imports: [RouterLink, AppIconComponent],
  templateUrl: './sectors-page.component.html',
  styleUrl: '../public-page.scss',
})
export class SectorsPageComponent implements OnInit {
  sectors = signal<PublicSector[]>([]);
  readonly i18n = inject(I18nService);

  constructor(private readonly content: PublicContentService) {}

  t(key: string): string {
    return this.i18n.t(key);
  }

  sectorName(slug: string, fallback: string): string {
    const key = `landing.sector.${slug}.name`;
    const val = this.i18n.t(key);
    return val && val !== key ? val : fallback;
  }

  sectorDesc(slug: string, fallback: string): string {
    const key = `landing.sector.${slug}.desc`;
    const val = this.i18n.t(key);
    return val && val !== key ? val : fallback;
  }

  ngOnInit(): void {
    this.content.getSectors().subscribe((s) => this.sectors.set(s));
  }

  icon(name: string): LucideIconInput {
    return name as LucideIconInput;
  }
}

