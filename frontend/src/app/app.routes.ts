import { Routes } from '@angular/router';
import { Home } from './feature/home/home';
import { HtmlCours } from './feature/HTML/html-cours/html-cours';
import { HomeCours } from './feature/home-cours/home-cours';
import { Accueil } from './feature/list-cours/accueil/accueil';
import { HomeExercice } from './feature/exercices/home-exercice/home-exercice';

import { SearchError } from './feature/exercices/searcherror/searcherror';
import { Qcm } from './feature/exercices/qcm/qcm';
import { CssCours } from './feature/css/css-cours/css-cours';
import { GitCours } from './feature/git-github/git-cours/git-cours';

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

  // Liste des routes pour l'accueil des cours

  {
    path: 'lesson/html/cours',
    component: HtmlCours,
  },

  {
    path: 'lesson/css/cours',
    component: CssCours,
  },

  {
    path: 'lesson/git/cours',
    component: GitCours,
  },
];
