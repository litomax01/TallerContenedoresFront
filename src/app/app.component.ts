import { Component } from '@angular/core';
import { MediaFormComponent } from './components/media-form/media-form.component';
import { MediaListComponent } from './components/media-list/media-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    MediaFormComponent,
    MediaListComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
}
