import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';
import {
  InvestGuide,
  LandingStats,
  NewsPage,
  PublicEvent,
  PublicNews,
  PublicOpportunity,
  PublicSector,
} from '../models/public-content.model';

@Injectable({ providedIn: 'root' })
export class PublicContentService {
  constructor(
    private readonly http: HttpClient,
    private readonly auth: AuthService,
  ) {}

  getLandingStats(): Observable<LandingStats> {
    return this.http.get<LandingStats>(`${environment.apiUrl}/landing/stats`);
  }

  getOpportunities(limit = 3): Observable<PublicOpportunity[]> {
    return this.http.get<PublicOpportunity[]>(`${environment.apiUrl}/opportunities`, {
      params: { limit: String(limit) },
    });
  }

  getNewsPage(opts: {
    page?: number;
    pageSize?: number;
    sector?: string;
    region?: string;
    q?: string;
  }): Observable<NewsPage> {
    let params = new HttpParams()
      .set('page', String(opts.page ?? 1))
      .set('pageSize', String(opts.pageSize ?? 10));
    if (opts.sector) params = params.set('sector', opts.sector);
    if (opts.region) params = params.set('region', opts.region);
    if (opts.q) params = params.set('q', opts.q);
    return this.http.get<NewsPage>(`${environment.apiUrl}/news`, { params });
  }

  getNewsById(id: string | number): Observable<PublicNews> {
    return this.http.get<PublicNews>(`${environment.apiUrl}/news/${id}`);
  }

  getSectors(): Observable<PublicSector[]> {
    return this.http.get<PublicSector[]>(`${environment.apiUrl}/sectors`);
  }

  getSector(slug: string): Observable<PublicSector> {
    return this.http.get<PublicSector>(`${environment.apiUrl}/sectors/${slug}`);
  }

  getEvents(type?: string, from?: string): Observable<PublicEvent[]> {
    let params = new HttpParams();
    if (type) params = params.set('type', type);
    if (from) params = params.set('from', from);
    return this.http.get<PublicEvent[]>(`${environment.apiUrl}/events`, { params });
  }

  getEvent(id: string | number): Observable<PublicEvent> {
    return this.http.get<PublicEvent>(`${environment.apiUrl}/events/${id}`);
  }

  registerEvent(id: string | number): Observable<{ success: boolean; message: string }> {
    return this.http.post<{ success: boolean; message: string }>(
      `${environment.apiUrl}/events/${id}/register`,
      {},
      { headers: this.auth.authHeaders() },
    );
  }

  getInvestGuide(): Observable<InvestGuide> {
    return this.http.get<InvestGuide>(`${environment.apiUrl}/investir`);
  }
}
