import { Component, OnInit, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';
import { CountryLabelComponent } from '../../../shared/components/country-label/country-label.component';
import { ConsultationService } from '../services/consultation.service';
import { Consultation, ConsultationStatus } from '../models/consultation.model';

type StatusTab = 'all' | ConsultationStatus;
type SortOption = 'recent' | 'oldest' | 'priority';

@Component({
  selector: 'app-consultations-list',
  standalone: true,
  imports: [RouterLink, FormsModule, PageHeaderComponent, StatusBadgeComponent, AppIconComponent, CountryLabelComponent],
  templateUrl: './consultations-list.component.html',
  styleUrl: './consultations-list.component.scss',
})
export class ConsultationsListComponent implements OnInit {
  all = signal<Consultation[]>([]);
  tab = signal<StatusTab>('all');
  q = signal('');
  sort = signal<SortOption>('recent');
  page = signal(1);
  readonly pageSize = 6;

  readonly tabs: { id: StatusTab; label: string }[] = [
    { id: 'all', label: 'Toutes' },
    { id: 'pending', label: 'En attente' },
    { id: 'answered', label: 'Répondues' },
    { id: 'scheduled', label: 'Planifiées' },
    { id: 'completed', label: 'Terminées' },
  ];

  filtered = computed(() => {
    let items = [...this.all()];
    const tab = this.tab();
    if (tab !== 'all') {
      items = items.filter((c) => c.status === tab);
    }
    const query = this.q().toLowerCase().trim();
    if (query) {
      items = items.filter(
        (c) => c.subject.toLowerCase().includes(query) || c.country.toLowerCase().includes(query),
      );
    }
    const sort = this.sort();
    if (sort === 'recent') {
      items.sort((a, b) => a.hoursAgo - b.hoursAgo);
    } else if (sort === 'oldest') {
      items.sort((a, b) => b.hoursAgo - a.hoursAgo);
    } else {
      const order = { high: 0, medium: 1, low: 2 };
      items.sort((a, b) => order[a.priority] - order[b.priority]);
    }
    return items;
  });

  paginated = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    return this.filtered().slice(start, start + this.pageSize);
  });

  totalPages = computed(() => Math.max(1, Math.ceil(this.filtered().length / this.pageSize)));

  constructor(private readonly consultationService: ConsultationService) {}

  ngOnInit(): void {
    this.consultationService.getAll().subscribe((data) => this.all.set(data));
  }

  setTab(tab: StatusTab): void {
    this.tab.set(tab);
    this.page.set(1);
  }

  onSearch(value: string): void {
    this.q.set(value);
    this.page.set(1);
  }

  onSort(value: SortOption): void {
    this.sort.set(value);
  }

  prevPage(): void {
    this.page.update((p) => Math.max(1, p - 1));
  }

  nextPage(): void {
    this.page.update((p) => Math.min(this.totalPages(), p + 1));
  }
}
