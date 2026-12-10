import { Component, signal } from '@angular/core';
import { LiComponent } from '../../../shared/li-component/li-component';
import { InitPage } from '../init-page/init-page';
import { RouterLink } from '@angular/router';
import { PremierePageCss } from '../premiere-page-css/premiere-page-css';
import { MoreCss } from '../more-css/more-css';

@Component({
  imports: [LiComponent, InitPage, PremierePageCss, RouterLink, MoreCss],
  selector: 'app-css-cours',
  styleUrl: './css-cours.css',
  templateUrl: './css-cours.html',
})
export class CssCours {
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
