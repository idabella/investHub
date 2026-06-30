import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CONSULTATIONS } from '../../../core/data/mock-data';
import { Consultation } from '../models/consultation.model';

@Injectable({ providedIn: 'root' })
export class ConsultationService {
  private consultations = [...CONSULTATIONS];

  getAll(): Observable<Consultation[]> {
    return of([...this.consultations]);
  }

  getById(id: string): Observable<Consultation> {
    const found = this.consultations.find((c) => c.id === id);
    return of(found ?? this.consultations[0]);
  }
}
