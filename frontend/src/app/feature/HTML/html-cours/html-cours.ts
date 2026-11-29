import { Component, signal } from '@angular/core';
import { LiComponent } from '../component/li-component/li-component';
import { InitPage } from '../component/cours/init-page/init-page';
import { FirstBalisePage } from '../component/cours/first-balise-page/first-balise-page';
import { HtmlExercices } from '../html-exercices/html-exercices';
import { MoreHtml } from '../component/cours/more-html/more-html';

@Component({
  imports: [LiComponent, InitPage, FirstBalisePage, HtmlExercices, MoreHtml],
  selector: 'app-html-cours',
  styleUrl: './html-cours.css',
  templateUrl: './html-cours.html',
})
export class HtmlCours {
  indexPage = signal(0);

  toggle(newInd: number) {
    this.indexPage.update((index) => newInd);
  }

  addIndex(actualInd: number) {
    console.log();
    if (actualInd < 3) {
      console.log('✅ add index');
      this.indexPage.update((index) => actualInd + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  soustractIndex(actualInd: number) {
    if (actualInd > 0) {
      console.log('✅ subs index');
      this.indexPage.update((index) => actualInd - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
