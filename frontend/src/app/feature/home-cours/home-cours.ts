import { Component, inject, input } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { AccueilCoursCardService } from '../../services/accueil-cours-card';
import { FlipCard } from '../../shared/flip-card/flip-card';

@Component({
  imports: [FlipCard, RouterLink],
  selector: 'app-home-cours',
  styleUrl: './home-cours.css',
  templateUrl: './home-cours.html',
})
export class HomeCours {
  private readonly accueilCoursCardService = inject(AccueilCoursCardService);
  readonly nameCours = input.required<string>();

  readonly data = toSignal(
    toObservable(this.nameCours).pipe(
      switchMap((name) => this.accueilCoursCardService.getCardByName(name)),
    ),
  );
}
