import { Routes } from '@angular/router';
import { Home } from './feature/home/home';
import { HtmlCours } from './feature/HTML/cours/html-cours/html-cours';
import { HomeCours } from './feature/home-cours/home-cours';
import { Accueil } from './feature/cours/accueil/accueil';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    title: 'Accueil',
    component: Home,
  },
  { path: 'accueil-cours', title: 'Liste des cours', component: Accueil },
  {
    path: 'lesson/:nameCours',
    component: HomeCours,
  },

  {
    path: 'lesson/html/cours',
    component: HtmlCours,
  },
];
