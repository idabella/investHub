import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PublicContentService } from '../../../core/services/public-content.service';
import { PublicNews } from '../../../core/models/public-content.model';

@Component({
  selector: 'app-news-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './news-detail.component.html',
  styleUrl: '../public-page.scss',
})
export class NewsDetailComponent implements OnInit {
  item = signal<PublicNews | null>(null);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly content: PublicContentService,
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.content.getNewsById(id).subscribe((n) => this.item.set(n));
  }
}
