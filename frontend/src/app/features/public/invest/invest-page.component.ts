import { Component, OnInit, inject, signal } from '@angular/core';
import { PublicContentService } from '../../../core/services/public-content.service';
import { I18nService } from '../../../core/services/i18n.service';
import { InvestGuide } from '../../../core/models/public-content.model';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';

@Component({
  selector: 'app-invest-page',
  standalone: true,
  imports: [AppIconComponent],
  templateUrl: './invest-page.component.html',
  styleUrl: '../public-page.scss',
})
export class InvestPageComponent implements OnInit {
  guide = signal<InvestGuide | null>(null);
  openFaq = signal<number | null>(0);
  readonly i18n = inject(I18nService);

  constructor(private readonly content: PublicContentService) {}

  t(key: string): string {
    return this.i18n.t(key);
  }

  ngOnInit(): void {
    this.content.getInvestGuide().subscribe((g) => this.guide.set(g));
  }

  toggleFaq(i: number): void {
    this.openFaq.set(this.openFaq() === i ? null : i);
  }
}

