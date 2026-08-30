import {
  Component,
  AfterViewInit,
  NgZone,
  QueryList,
  ViewChildren,
  ElementRef,
  OnDestroy,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AppIconComponent } from '../../../shared/components/app-icon/app-icon.component';
import { PublicContentService } from '../../../core/services/public-content.service';
import { I18nService } from '../../../core/services/i18n.service';

/* ── Interfaces ─────────────────────────────────────────────── */
export interface StatCard {
  icon: string;
  value: number;
  suffix: string;
  labelKey: string;
  color: string;
}

export interface UserType {
  id: string;
  icon: string;
  title: string;
  description: string;
  badge: string;
  badgeColor: string;
  features: string[];
}

export interface HowItWorksStep {
  step: number;
  icon: string;
  title: string;
  description: string;
  color: string;
}

export interface Opportunity {
  id: number;
  title: string;
  sector: string;
  country: string;
  amount: string;
  description: string;
  date: string;
  badge: string;
  roi: string;
}

export interface NewsItem {
  id: number;
  title: string;
  summary: string;
  date: string;
  category: string;
  img: string;
  readTime: string;
}

export interface Sector {
  id: number;
  slug?: string;
  icon: string;
  name: string;
  description: string;
  color: string;
  img: string;
  projectCount: number;
}

export interface WhyCard {
  icon: string;
  title: string;
  description: string;
  stat?: string;
}

/* ── Component ──────────────────────────────────────────────── */
@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterLink, AppIconComponent],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss',
})
export class LandingPageComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChildren('counterEl') counterEls!: QueryList<ElementRef<HTMLElement>>;

  private observer?: IntersectionObserver;
  readonly i18n = inject(I18nService);

  /* ── Stat cards ─────────────────────────────────────────── */
  statCards: StatCard[] = [
    { icon: 'users', value: 4200, suffix: '+', labelKey: 'landing.stats.investors', color: '#6b7fa8' },
    { icon: 'briefcase', value: 2500, suffix: '+', labelKey: 'landing.stats.opportunities', color: '#E7C27A' },
    { icon: 'layers', value: 6, suffix: '', labelKey: 'landing.stats.sectors', color: '#5f8f76' },
    { icon: 'users', value: 15000, suffix: '+', labelKey: 'landing.stats.users', color: '#b89456' },
  ];
  displayValues: number[] = [0, 0, 0, 0];

  userTypes = computed<UserType[]>(() => {
    const t = (k: string) => this.i18n.t(k);
    return [
      {
        id: 'investor',
        icon: 'trending-up',
        title: t('landing.user.investor.title'),
        description: t('landing.user.investor.desc'),
        badge: t('landing.user.investor.badge'),
        badgeColor: '#5f8f76',
        features: [
          t('landing.user.investor.f1'),
          t('landing.user.investor.f2'),
          t('landing.user.investor.f3'),
          t('landing.user.investor.f4'),
        ],
      },
      {
        id: 'expert',
        icon: 'briefcase',
        title: t('landing.user.expert.title'),
        description: t('landing.user.expert.desc'),
        badge: t('landing.user.expert.badge'),
        badgeColor: '#6b7fa8',
        features: [
          t('landing.user.expert.f1'),
          t('landing.user.expert.f2'),
          t('landing.user.expert.f3'),
          t('landing.user.expert.f4'),
        ],
      },
      {
        id: 'local-partner',
        icon: 'handshake',
        title: t('landing.user.local-partner.title'),
        description: t('landing.user.local-partner.desc'),
        badge: t('landing.user.local-partner.badge'),
        badgeColor: '#b89456',
        features: [
          t('landing.user.local-partner.f1'),
          t('landing.user.local-partner.f2'),
          t('landing.user.local-partner.f3'),
          t('landing.user.local-partner.f4'),
        ],
      },
      {
        id: 'international-company',
        icon: 'building-2',
        title: t('landing.user.international-company.title'),
        description: t('landing.user.international-company.desc'),
        badge: t('landing.user.international-company.badge'),
        badgeColor: '#b86f65',
        features: [
          t('landing.user.international-company.f1'),
          t('landing.user.international-company.f2'),
          t('landing.user.international-company.f3'),
          t('landing.user.international-company.f4'),
        ],
      },
    ];
  });

  howItWorksSteps = computed<HowItWorksStep[]>(() => {
    const t = (k: string) => this.i18n.t(k);
    return [
      { step: 1, icon: 'user-plus', title: t('landing.hiw.1.title'), description: t('landing.hiw.1.desc'), color: '#6b7fa8' },
      { step: 2, icon: 'layers', title: t('landing.hiw.2.title'), description: t('landing.hiw.2.desc'), color: '#E7C27A' },
      { step: 3, icon: 'compass', title: t('landing.hiw.3.title'), description: t('landing.hiw.3.desc'), color: '#5f8f76' },
      { step: 4, icon: 'trending-up', title: t('landing.hiw.4.title'), description: t('landing.hiw.4.desc'), color: '#b89456' },
    ];
  });

  whyCards = computed<WhyCard[]>(() => {
    const t = (k: string) => this.i18n.t(k);
    return [
      { icon: 'map-pin', title: t('landing.why.1.title'), description: t('landing.why.1.desc'), stat: '1Md+' },
      { icon: 'percent', title: t('landing.why.2.title'), description: t('landing.why.2.desc'), stat: '100%' },
      { icon: 'graduation-cap', title: t('landing.why.3.title'), description: t('landing.why.3.desc'), stat: '80K/an' },
      { icon: 'wifi', title: t('landing.why.4.title'), description: t('landing.why.4.desc'), stat: '3 ports' },
      { icon: 'smartphone', title: t('landing.why.5.title'), description: t('landing.why.5.desc'), stat: '450+' },
      { icon: 'handshake', title: t('landing.why.6.title'), description: t('landing.why.6.desc'), stat: '19+' },
    ];
  });

  private readonly rawOpportunities = signal<Opportunity[]>([]);
  private readonly rawNews = signal<NewsItem[]>([]);
  private readonly rawSectors = signal<Sector[]>([]);

  opportunities = computed(() =>
    this.rawOpportunities().map((o) => ({
      ...o,
      title: this.tr(`landing.opp.${o.id}.title`, o.title),
      description: this.tr(`landing.opp.${o.id}.desc`, o.description),
      sector: this.tr(`landing.opp.${o.id}.sector`, o.sector),
      country: this.tr(`landing.opp.${o.id}.country`, o.country),
      badgeKey: o.badge,
      badge: this.tr(`landing.badge.${o.badge}`, o.badge),
    })),
  );

  news = computed(() =>
    this.rawNews().map((n) => ({
      ...n,
      title: this.tr(`landing.news.${n.id}.title`, n.title),
      summary: this.tr(`landing.news.${n.id}.summary`, n.summary),
      category: this.tr(`landing.news.${n.id}.category`, n.category),
      readTime: this.i18n.t('landing.read.min', { n: n.readTime.replace(/\D/g, '') || '5' }),
    })),
  );

  sectors = computed(() =>
    this.rawSectors().map((s) => ({
      ...s,
      name: s.slug ? this.tr(`landing.sector.${s.slug}.name`, s.name) : s.name,
      description: s.slug ? this.tr(`landing.sector.${s.slug}.desc`, s.description) : s.description,
    })),
  );

  constructor(
    private ngZone: NgZone,
    private readonly content: PublicContentService,
    private readonly route: ActivatedRoute,
  ) {}

  t(key: string, params?: Record<string, string | number>): string {
    return this.i18n.t(key, params);
  }

  private tr(key: string, fallback: string): string {
    const value = this.i18n.t(key);
    return value === key ? fallback : value;
  }

  ngOnInit(): void {
    const sectorSlug = this.route.snapshot.queryParamMap.get('secteur');
    forkJoin({
      stats: this.content.getLandingStats(),
      opportunities: this.content.getOpportunities(sectorSlug ? 24 : 3),
      news: this.content.getNewsPage({ page: 1, pageSize: 3 }),
      sectors: this.content.getSectors(),
    }).subscribe({
      next: ({ stats, opportunities, news, sectors }) => {
        this.statCards[0].value = stats.investors;
        this.statCards[1].value = stats.opportunities;
        this.statCards[2].value = stats.sectors;
        this.statCards[3].value = stats.users;
        const sectorName = sectors.find((s) => s.slug === sectorSlug)?.name;
        this.rawOpportunities.set(
          sectorName
            ? opportunities.filter((o) => o.sector.toLowerCase() === sectorName.toLowerCase()).slice(0, 3)
            : opportunities.slice(0, 3),
        );
        this.rawNews.set(news.items);
        this.rawSectors.set(
          sectors.map((s) => ({
            id: s.id,
            slug: s.slug,
            icon: s.icon,
            name: s.name,
            description: s.description,
            color: s.color,
            img: s.img,
            projectCount: s.projectCount,
          })),
        );
        this.displayValues = [0, 0, 0, 0];
        setTimeout(() => this.setupCounterObserver());
      },
    });
  }

  ngAfterViewInit(): void {
    this.setupCounterObserver();
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private setupCounterObserver(): void {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = parseInt(entry.target.getAttribute('data-index') ?? '0', 10);
            this.ngZone.run(() => this.animateCounter(idx));
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    setTimeout(() => {
      this.counterEls.forEach((el) => this.observer?.observe(el.nativeElement));
    }, 100);
  }

  private animateCounter(idx: number): void {
    const target = this.statCards[idx].value;
    const duration = 2000;
    const step = 16;
    const steps = duration / step;
    let current = 0;
    const increment = target / steps;
    const timer = setInterval(() => {
      current = Math.min(current + increment, target);
      this.displayValues[idx] = Math.floor(current);
      if (current >= target) clearInterval(timer);
    }, step);
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('fr-TN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  }

  getBadgeColor(badge: string): string {
    const map: Record<string, string> = {
      Nouveau: '#5f8f76',
      Premium: '#E7C27A',
      Urgent: '#b86f65',
    };
    return map[badge] ?? '#495a80';
  }
}
