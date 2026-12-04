import { Component, signal } from '@angular/core';
import { LiComponent } from '../../../../shared/li-component/li-component';
import { InitPage } from '../init-page/init-page';
import { FirstBalisePage } from '../first-balise-page/first-balise-page';
import { MoreHtml } from '../more-html/more-html';
import { RouterLink } from '@angular/router';

@Component({
  imports: [LiComponent, InitPage, FirstBalisePage, MoreHtml, RouterLink],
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
