import type { SearchErrorIn, SearchErrorOut } from '../feature/models/exercices/search-error.model';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, Service, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SearchErrorService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8000/searcherror';

  create(payload: SearchErrorIn) {
    return this.http.post<SearchErrorIn>(this.apiUrl, payload);
  }

  getById(search_error_id: number): Observable<SearchErrorOut> {
    return this.http.get<SearchErrorOut>(`${this.apiUrl}/${search_error_id}`);
  }

  getBySubject(subject_name: string): Observable<SearchErrorOut[]> {
    return this.http.get<SearchErrorOut[]>(`${this.apiUrl}/subject/${subject_name}`);
  }

  deleteSearchError(search_error_id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${search_error_id}`);
  }
}
