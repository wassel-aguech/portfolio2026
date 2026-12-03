import { Routes } from '@angular/router';
import { HomeComponent } from './components/home.component';
import { ArticleDetailsComponent } from './components/article-details.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'article/:slug', component: ArticleDetailsComponent },
  { path: '**', redirectTo: '' }
];
