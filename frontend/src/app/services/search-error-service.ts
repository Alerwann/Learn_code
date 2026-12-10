import type { SearchErrorIn, SearchErrorOut } from '../feature/models/exercices/search-error.model';
import { Injectable } from '@angular/core';
import { from, map, Observable } from 'rxjs';
import api from './api';

@Injectable({
  providedIn: 'root',
})
export class SearchErrorService {
  private readonly apiUrl = 'searcherror';

  create(payload: SearchErrorIn) {
    return from(api.post<SearchErrorIn>(this.apiUrl, payload));
  }

  getById(search_error_id: number): Observable<SearchErrorOut> {
    return from(api.get<SearchErrorOut>(`${this.apiUrl}/${search_error_id}`)).pipe(
      map((response) => response.data),
    );
  }

  getBySubject(subject_name: string): Observable<SearchErrorOut[]> {
    return from(api.get<SearchErrorOut[]>(`${this.apiUrl}/subject/${subject_name}`)).pipe(
      map((response) => response.data),
    );
  }

  deleteSearchError(search_error_id: number): Observable<void> {
    return from(api.delete<void>(`${this.apiUrl}/${search_error_id}`)).pipe(
      map((response) => response.data),
    );
  }
}
