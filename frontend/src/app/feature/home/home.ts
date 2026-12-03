import { Component } from '@angular/core';
import { InfoSite } from './components/info-site/info-site';

@Component({
  imports: [InfoSite],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  title = 'home';
}
