import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LucideIconInput } from '@lucide/angular';
import { PublicContentService } from '../../../core/services/public-content.service';
import { PublicSector } from '../../../core/models/public-content.model';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';

@Component({
  selector: 'app-sector-detail',
  standalone: true,
  imports: [RouterLink, AppIconComponent],
  templateUrl: './sector-detail.component.html',
  styleUrl: '../public-page.scss',
})
export class SectorDetailComponent implements OnInit {
  sector = signal<PublicSector | null>(null);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly content: PublicContentService,
  ) {}

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug')!;
    this.content.getSector(slug).subscribe((s) => this.sector.set(s));
  }

  icon(name: string): LucideIconInput {
    return name as LucideIconInput;
  }

  barHeight(value: number, series: { value: number }[]): number {
    const max = Math.max(...series.map((p) => p.value), 1);
    return Math.round((value / max) * 100);
  }
}
