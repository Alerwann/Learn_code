import { HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { from, map, Observable } from 'rxjs';
import { BaliseInfoIn, BaliseInfoOut } from '../feature/models/html/balise-info.model';
import api from './api';

@Injectable({
  providedIn: 'root',
})
export class BaliseInfoService {
  apiUrl = 'balises';

  getBalises(limit = 100, offset = 0): Observable<BaliseInfoOut[]> {
    const params = new HttpParams().set('limit', limit).set('offset', offset);
    return from(api.get<BaliseInfoOut[]>(this.apiUrl, { params })).pipe(
      map((response) => response.data),
    );
  }

  getBaliseById(id: number): Observable<BaliseInfoOut> {
    return from(api.get<BaliseInfoOut>(`${this.apiUrl}/${id}`)).pipe(
      map((response) => response.data),
    );
  }

  createBalise(payload: BaliseInfoIn): Observable<BaliseInfoOut> {
    return from(api.post<BaliseInfoOut>(this.apiUrl, payload)).pipe(
      map((response) => response.data),
    );
  }

  updateBalise(id: number, payload: BaliseInfoIn): Observable<BaliseInfoOut> {
    return from(api.put<BaliseInfoOut>(`${this.apiUrl}/${id}`, payload)).pipe(
      map((response) => response.data),
    );
  }

  deleteBalise(id: number): Observable<void> {
    return from(api.delete<void>(`${this.apiUrl}/${id}`)).pipe(map((response) => response.data));
  }
}
