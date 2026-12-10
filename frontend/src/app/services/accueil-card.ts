import { Injectable } from '@angular/core';
import { from, map, Observable } from 'rxjs';
import { AccueilCard } from '../feature/models/accueil-card/accueil-card.model';
import api from './api';

@Injectable({
  providedIn: 'root',
})
export class AccueilCardService {
  getCards(): Observable<AccueilCard[]> {
    return from(api.get<AccueilCard[]>('accueil-cards')).pipe(map((response) => response.data));
  }

  getCardById(id: string): Observable<AccueilCard> {
    return from(api.get<AccueilCard>(`accueil-cards/${id}`)).pipe(map((response) => response.data));
  }
}
