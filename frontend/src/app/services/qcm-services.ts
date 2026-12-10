import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Qcm } from '../feature/models/exercices/qcm.model';

@Injectable({
  providedIn: 'root',
})
export class QcmServices {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8000/qcm';

  getQcmBySubject(nameSubject: string): Observable<Qcm[]> {
    return this.http.get<Qcm[]>(`${this.apiUrl}/subject/${nameSubject}`);
  }
}
