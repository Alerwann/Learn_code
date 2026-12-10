import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { from, map, Observable } from 'rxjs';
import { Qcm } from '../feature/models/exercices/qcm.model';
import api from './api';

@Injectable({
  providedIn: 'root',
})
export class QcmServices {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'qcm';

  getQcmBySubject(nameSubject: string): Observable<Qcm[]> {
    return from(api.get<Qcm[]>(`${this.apiUrl}/subject/${nameSubject}`)).pipe(
      map((response) => response.data),
    );
  }
}
