import { Routes } from '@angular/router';
import { Home } from './feature/home/home';
import { HtmlCours } from './feature/HTML/cours/html-cours/html-cours';
import { HomeCours } from './feature/home-cours/home-cours';
import { Accueil } from './feature/list-cours/accueil/accueil';
import { HomeExercice } from './feature/exercices/home-exercice/home-exercice';
import { Qcm } from './feature/HTML/exercices/qcm/qcm';
import { SearchError } from './feature/exercices/searcherror/searcherror';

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
    path: 'lesson/html/cours',
    component: HtmlCours,
  },
  {
    path: 'exercices/html/qcm',
    component: Qcm,
  },
];
