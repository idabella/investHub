import { Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { Sector } from '../models/register.models';

const MOCK_SECTORS: Sector[] = [
  { id: 'technology', label: 'Technology' },
  { id: 'agriculture', label: 'Agriculture' },
  { id: 'tourism', label: 'Tourism' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'industry', label: 'Industry' },
  { id: 'energy', label: 'Energy' },
  { id: 'education', label: 'Education' },
  { id: 'finance', label: 'Finance' },
  { id: 'logistics', label: 'Logistics' },
  { id: 'real-estate', label: 'Real Estate' },
];

@Injectable({ providedIn: 'root' })
export class SectorService {
  getAll(): Observable<Sector[]> {
    return of(MOCK_SECTORS).pipe(delay(100));
  }
}
