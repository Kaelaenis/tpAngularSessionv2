import { Component } from '@angular/core';
import { Article } from '../article';

@Component({
  selector: 'app-session',
  templateUrl: './session.component.html',
  styleUrls: ['./session.component.css']
})
export class SessionComponent {
  articles : Article[] = [];

  ref : number = 0;
  marque : string = "";
  prix : number = 0;

  add() {
    let article : Article = {
      ref : this.ref,
      marque : this.marque,
      prix : this.prix
    }
    this.articles.push(article);
  }

  save() {
    localStorage.setItem("articles", JSON.stringify(this.articles));
  }
}
