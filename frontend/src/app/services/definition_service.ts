import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { from, map, Observable } from 'rxjs';
import { DefinitionIn, DefinitionOut } from '../shared/models/definition_model.model';
import api from './api';

@Injectable({
  providedIn: 'root',
})
export class DefinitionService {
  private readonly apiUrl = 'definition';

  getDefinitions(): Observable<DefinitionOut[]> {
    return from(api.get<DefinitionOut[]>(this.apiUrl)).pipe(map((response) => response.data));
  }

  getDefinitionById(def_id: number): Observable<DefinitionOut> {
    return from(api.get<DefinitionOut>(`${this.apiUrl}/${def_id}`)).pipe(
      map((response) => response.data),
    );
  }

  getDefinitionByCategory(def_category: string): Observable<DefinitionOut[]> {
    return from(api.get<DefinitionOut[]>(`${this.apiUrl}/category/${def_category}`)).pipe(
      map((response) => response.data),
    );
  }

  createDefinition(payload: DefinitionIn): Observable<DefinitionOut> {
    return from(api.post<DefinitionOut>(this.apiUrl, payload)).pipe(
      map((response) => response.data),
    );
  }

  updateDefinition(def_id: number, payload: DefinitionIn): Observable<DefinitionOut> {
    return from(api.put<DefinitionOut>(`${this.apiUrl}/${def_id}`, payload)).pipe(
      map((response) => response.data),
    );
  }

  deleteDefinition(def_id: number): Observable<void> {
    return from(api.delete<void>(`${this.apiUrl}/${def_id}`)).pipe(
      map((response) => response.data),
    );
  }
}
