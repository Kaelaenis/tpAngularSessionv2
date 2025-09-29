import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SessionComponent } from './session/session.component';
import { ArticlesComponent } from './articles/articles.component';

const routes: Routes = [
  { path: 'session', component: SessionComponent },
  { path: 'articles', component: ArticlesComponent }  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
