import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-home-exercice',
  styleUrl: './home-exercice.css',
  templateUrl: './home-exercice.html',
})
export class HomeExercice {
  readonly nameExo = input.required<string>();
}
