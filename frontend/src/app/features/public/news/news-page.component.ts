import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PublicContentService } from '../../../core/services/public-content.service';
import { I18nService } from '../../../core/services/i18n.service';
import { PublicNews } from '../../../core/models/public-content.model';

@Component({
  selector: 'app-news-page',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './news-page.component.html',
  styleUrl: '../public-page.scss',
})
export class NewsPageComponent implements OnInit {
  items = signal<PublicNews[]>([]);
  total = signal(0);
  page = 1;
  pageSize = 10;
  sector = '';
  region = '';
  q = '';
  readonly sectors = ['Tourisme', 'Agriculture', 'Technologies', 'Énergies', 'Textile', 'Logistique'];
  readonly regions = ['Grand Tunis', 'National', 'Centre', 'Monastir', 'Sahel', 'Sud', 'Nord'];
  readonly i18n = inject(I18nService);

  constructor(private readonly content: PublicContentService) {}

  t(key: string): string {
    return this.i18n.t(key);
  }

  newsTitle(id: string | number, fallback: string): string {
    const key = `landing.news.${id}.title`;
    const val = this.i18n.t(key);
    return val && val !== key ? val : fallback;
  }

  newsSummary(id: string | number, fallback: string): string {
    const key = `landing.news.${id}.summary`;
    const val = this.i18n.t(key);
    return val && val !== key ? val : fallback;
  }

  newsCategory(id: string | number, fallback: string): string {
    const key = `landing.news.${id}.category`;
    const val = this.i18n.t(key);
    return val && val !== key ? val : fallback;
  }


  ngOnInit(): void {
    this.load();
  }

  load(page = this.page): void {
    this.page = page;
    this.content
      .getNewsPage({
        page,
        pageSize: this.pageSize,
        sector: this.sector || undefined,
        region: this.region || undefined,
        q: this.q || undefined,
      })
      .subscribe((res) => {
        this.items.set(res.items);
        this.total.set(res.total);
      });
  }

  pages(): number[] {
    const n = Math.max(1, Math.ceil(this.total() / this.pageSize));
    return Array.from({ length: n }, (_, i) => i + 1);
  }
}
