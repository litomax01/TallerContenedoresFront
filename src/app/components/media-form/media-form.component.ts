import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MediaService } from '../../services/media.service';
import { Media } from '../../models/media';

@Component({
  selector: 'app-media-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './media-form.component.html'
})
export class MediaFormComponent implements OnInit {

  media: Media = {
    titulo: '',
    tipo: '',
    anio: new Date().getFullYear(),
    calificacion: 0,
    estado: ''
  };

  saving = false;
  errorMsg = '';
  editId: number | null = null;

  constructor(
    private mediaService: MediaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.editId = Number(idParam);
      this.cargarParaEditar(this.editId);
    }
  }

  cargarParaEditar(id: number): void {
    this.mediaService.getById(id).subscribe({
      next: (data) => this.media = data,
      error: (err) => {
        console.error(err);
        this.errorMsg = 'No se pudo cargar el registro para editar.';
      }
    });
  }

  guardar(): void {
    this.saving = true;
    this.errorMsg = '';

    if (this.editId) {
      this.mediaService.update(this.editId, this.media).subscribe({
        next: (resp) => {
          this.saving = false;
          if (resp.status >= 200 && resp.status < 300) this.router.navigateByUrl('/');
          else this.errorMsg = 'No se pudo actualizar. Revisa los datos.';
        },
        error: (err) => {
          console.error(err);
          this.errorMsg = 'No se pudo actualizar. Revisa los datos.';
          this.saving = false;
        }
      });
      return;
    }

    this.mediaService.create(this.media).subscribe({
      next: (resp) => {
        this.saving = false;
        if (resp.status >= 200 && resp.status < 300) this.router.navigateByUrl('/');
        else this.errorMsg = 'No se pudo guardar. Revisa los datos.';
      },
      error: (err) => {
        console.error(err);
        this.errorMsg = 'No se pudo guardar. Revisa los datos.';
        this.saving = false;
      }
    });
  }
}