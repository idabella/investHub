import { Component, OnInit, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { StatCardComponent } from '../../../shared/components/stat-card/stat-card.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
import { CurrencyFormatPipe } from '../../../shared/pipes/format.pipes';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';
import { RevenueService } from '../services/revenue.service';
import { DashboardStats } from '../../dashboard/models/stats.model';
import { MonthlyRevenue, Transaction, TransactionStatus } from '../models/transaction.model';

@Component({
  selector: 'app-revenue-page',
  standalone: true,
  imports: [
    FormsModule,
    PageHeaderComponent,
    StatCardComponent,
    StatusBadgeComponent,
    CurrencyFormatPipe,
    AppIconComponent,
  ],
  templateUrl: './revenue-page.component.html',
  styleUrl: './revenue-page.component.scss',
})
export class RevenuePageComponent implements OnInit {
  stats = signal<DashboardStats | null>(null);
  monthly = signal<MonthlyRevenue[]>([]);
  transactions = signal<Transaction[]>([]);
  q = signal('');
  filter = signal<'all' | TransactionStatus>('all');
  tooltip = signal<{ x: number; y: number; value: number; month: string } | null>(null);

  filteredTransactions = computed(() => {
    let items = [...this.transactions()];
    const f = this.filter();
    if (f !== 'all') {
      items = items.filter((t) => t.status === f);
    }
    const query = this.q().toLowerCase().trim();
    if (query) {
      items = items.filter(
        (t) => t.description.toLowerCase().includes(query) || t.id.toLowerCase().includes(query),
      );
    }
    return items;
  });

  chartPath = computed(() => this.buildChartPath(this.monthly()));

  constructor(private readonly revenueService: RevenueService) {}

  ngOnInit(): void {
    this.revenueService.getStats().subscribe((s) => this.stats.set(s));
    this.revenueService.getMonthlyRevenue().subscribe((m) => this.monthly.set(m));
    this.revenueService.getTransactions().subscribe((t) => this.transactions.set(t));
  }

  onSearch(value: string): void {
    this.q.set(value);
  }

  onFilter(value: 'all' | TransactionStatus): void {
    this.filter.set(value);
  }

  exportData(): void {
    // decorative no-op
  }

  showTooltip(event: MouseEvent, index: number): void {
    const data = this.monthly()[index];
    const target = event.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    this.tooltip.set({ x: rect.left + rect.width / 2, y: rect.top, value: data.revenue, month: data.month });
  }

  hideTooltip(): void {
    this.tooltip.set(null);
  }

  private buildChartPath(data: MonthlyRevenue[]): string {
    if (!data.length) return '';
    const max = Math.max(...data.map((d) => d.revenue));
    const width = 600;
    const height = 200;
    const points = data.map((d, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - (d.revenue / max) * (height - 20);
      return `${x},${y}`;
    });
    const area = `M0,${height} L${points.join(' L')} L${width},${height} Z`;
    return area;
  }

  chartLinePoints(data: MonthlyRevenue[]): string {
    if (!data.length) return '';
    const max = Math.max(...data.map((d) => d.revenue));
    const width = 600;
    const height = 200;
    return data
      .map((d, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - (d.revenue / max) * (height - 20);
        return `${x},${y}`;
      })
      .join(' ');
  }

  chartPointY(revenue: number, data: MonthlyRevenue[]): number {
    const max = Math.max(...data.map((d) => d.revenue));
    return 200 - (revenue / max) * 180;
  }
}
