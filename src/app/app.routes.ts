import { Routes } from '@angular/router';
import { MediaListComponent } from './components/media-list/media-list.component';
import { MediaFormComponent } from './components/media-form/media-form.component';

export const routes: Routes = [
  { path: '', component: MediaListComponent },
  { path: 'new', component: MediaFormComponent },
  { path: 'edit/:id', component: MediaFormComponent },
  { path: '**', redirectTo: '' }
];