import { Routes } from '@angular/router';
import { Home } from './feature/home/home';
import { HtmlCours } from './feature/HTML/cours/html-cours/html-cours';
import { HomeCours } from './feature/home-cours/home-cours';
import { Accueil } from './feature/list-cours/accueil/accueil';
import { HomeExercice } from './feature/exercices/home-exercice/home-exercice';

import { SearchError } from './feature/exercices/searcherror/searcherror';
import { Qcm } from './feature/exercices/qcm/qcm';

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
    path: 'exercices/:nameExo',
    component: HomeExercice,
  },
  {
    path: 'exercices/searcherror/:nameSubject',
    component: SearchError,
  },
  {
    path: 'exercices/qcm/:nameSubject',
    component: Qcm,
  },

  {
    path: 'lesson/html/cours',
    component: HtmlCours,
  },
];
