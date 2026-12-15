import { Component, signal } from '@angular/core';
import { LiComponent } from '../../../shared/li-component/li-component';
import { RouterLink } from '@angular/router';
import { GitConfiguration } from '../git-configuration/git-configuration';

@Component({
  imports: [LiComponent, RouterLink, GitConfiguration],
  selector: 'app-git-cours',
  styleUrl: './git-cours.css',
  templateUrl: './git-cours.html',
})
export class GitCours {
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
