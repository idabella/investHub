import { Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { Country } from '../models/register.models';

const MOCK_COUNTRIES: Country[] = [
  { code: 'TN', name: 'Tunisia' },
  { code: 'MA', name: 'Morocco' },
  { code: 'FR', name: 'France' },
  { code: 'DE', name: 'Germany' },
  { code: 'CA', name: 'Canada' },
  { code: 'AE', name: 'United Arab Emirates' },
  { code: 'US', name: 'United States' },
];

@Injectable({ providedIn: 'root' })
export class CountryService {
  getAll(): Observable<Country[]> {
    return of(MOCK_COUNTRIES).pipe(delay(100));
  }
}
