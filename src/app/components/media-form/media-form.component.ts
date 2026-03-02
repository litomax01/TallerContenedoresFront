import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MediaService } from '../../services/media.service';
import { Media } from '../../models/media';

@Component({
  selector: 'app-media-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './media-form.component.html'
})
export class MediaFormComponent {

  media: Media = {
    titulo: '',
    tipo: '',
    anio: 2024,
    calificacion: 0,
    estado: ''
  };

  constructor(private mediaService: MediaService) {}

  guardar() {
    this.mediaService.create(this.media).subscribe(() => {
      alert('Media guardada correctamente');
      this.media = {
        titulo: '',
        tipo: '',
        anio: 2024,
        calificacion: 0,
        estado: ''
      };
    });
  }
}
