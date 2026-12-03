import { Component } from '@angular/core';
import { CardsGrid } from '../component/cards-grid/cards-grid';

@Component({
  imports: [CardsGrid],
  selector: 'app-accueil',
  styleUrl: './accueil.css',
  templateUrl: './accueil.html',
})
export class Accueil {}
