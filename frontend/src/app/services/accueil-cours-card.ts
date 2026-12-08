import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AccueilCourdCard } from '../feature/models/cours/accueil-cours-card.model';

@Injectable({
  providedIn: 'root',
})
export class AccueilCoursCardService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8000/accueil-cours-cards';

  getCards(): Observable<AccueilCourdCard[]> {
    return this.http.get<AccueilCourdCard[]>(this.apiUrl);
  }

  getCardById(id: string): Observable<AccueilCourdCard> {
    return this.http.get<AccueilCourdCard>(`${this.apiUrl}/${id}`);
  }

  getCardByName(nameCours: string): Observable<AccueilCourdCard> {
    return this.http.get<AccueilCourdCard>(`${this.apiUrl}/name/${nameCours}`);
  }
}
