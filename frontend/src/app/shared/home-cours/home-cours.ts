import { Component, input } from '@angular/core';
import { FlipCard } from '../flip-card/flip-card';
import { RouterLink } from '@angular/router';

@Component({
  imports: [FlipCard, RouterLink],
  selector: 'app-home-cours',
  styleUrl: './home-cours.css',
  templateUrl: './home-cours.html',
})
export class HomeCours {}
