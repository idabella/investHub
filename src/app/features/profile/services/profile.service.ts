import { Injectable, signal } from '@angular/core';
import { Observable, of } from 'rxjs';
import { EXPERT } from '../../../core/data/mock-data';
import { Expert } from '../models/expert.model';

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private original = { ...EXPERT, expertiseTags: [...EXPERT.expertiseTags] };
  readonly expert = signal<Expert>({ ...this.original, expertiseTags: [...this.original.expertiseTags] });

  getExpert(): Observable<Expert> {
    return of({ ...this.expert(), expertiseTags: [...this.expert().expertiseTags] });
  }

  updateExpert(data: Expert): void {
    this.expert.set({ ...data, expertiseTags: [...data.expertiseTags] });
  }

  resetExpert(): void {
    this.expert.set({ ...this.original, expertiseTags: [...this.original.expertiseTags] });
  }
}
