import { Component, inject } from '@angular/core';

import { toSignal } from '@angular/core/rxjs-interop';
import { AccueilCardService } from '../../../../services/accueil-card';
import { Cardcomponent } from '../../../../shared/cardcomponent/cardcomponent';
import { RouterLink } from '@angular/router';

@Component({
  imports: [Cardcomponent, RouterLink],
  selector: 'app-cards-grid',
  styleUrl: './cards-grid.css',
  templateUrl: './cards-grid.html',
})
export class CardsGrid {
  private readonly accueilCardService = inject(AccueilCardService);
  items = toSignal(this.accueilCardService.getCards(), { initialValue: [] });
}
