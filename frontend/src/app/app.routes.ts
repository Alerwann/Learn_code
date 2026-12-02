import { Routes } from '@angular/router';
import { Home } from './feature/home/home';
import { HomeHtml } from './feature/HTML/home-html/home-html';
import { HtmlCours } from './feature/HTML/cours/html-cours/html-cours';
import { HomeCours } from './shared/home-cours/home-cours';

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
  {
    path: 'html',
    children: [
      { path: '', component: HomeHtml },
      {
        path: 'cours',
        component: HtmlCours,
      },
    ],
  },
];
