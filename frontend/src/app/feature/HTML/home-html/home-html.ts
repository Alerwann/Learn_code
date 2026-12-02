import { Component, inject, signal } from '@angular/core';
import { HomeCours } from '../../../shared/home-cours/home-cours';
import { AccueilCoursCardService } from '../../../services/accueil-cours-card';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  imports: [HomeCours],
  selector: 'app-home-html',
  styleUrl: './home-html.css',
  templateUrl: './home-html.html',
})
export class HomeHtml {
  isFlipped = signal(false);
  private readonly accueilCoursCardService = inject(AccueilCoursCardService);

  data = toSignal(this.accueilCoursCardService.getCardByName('HTML'));

  toggle() {
    this.isFlipped.update((v) => !v);
  }
}
