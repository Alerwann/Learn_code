import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { from, map, Observable } from 'rxjs';
import { AccueilCourdCard } from '../feature/models/cours/accueil-cours-card.model';
import api from './api';

@Injectable({
  providedIn: 'root',
})
export class AccueilCoursCardService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8000/accueil-cours-cards';

  getCards(): Observable<AccueilCourdCard[]> {
    return from(api.get<AccueilCourdCard[]>('accueil-cours-cards')).pipe(
      map((response) => response.data),
    );
  }

  getCardById(id: string): Observable<AccueilCourdCard> {
    return from(api.get<AccueilCourdCard>(`accueil-cours-cards/${id}`)).pipe(
      map((response) => response.data),
    );
  }

  getCardByName(nameCours: string): Observable<AccueilCourdCard> {
    return from(api.get<AccueilCourdCard>(`accueil-cours-cards/name/${nameCours}`)).pipe(
      map((response) => response.data),
    );
  }
}
