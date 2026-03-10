import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { MediaService } from '../../services/media.service';
import { Media } from '../../models/media';

@Component({
  selector: 'app-media-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './media-list.component.html',
  styleUrls: ['./media-list.component.css']
})
export class MediaListComponent implements OnInit {

  medias: Media[] = [];
  filtro = '';

  successMsg = '';
  errorMsg = '';
  loading = false;

  constructor(private mediaService: MediaService, private router: Router) {}

  ngOnInit(): void {
    this.cargarMedias();
  }

  cargarMedias(): void {
    this.loading = true;
    this.successMsg = '';
    this.errorMsg = '';

    this.mediaService.getAll().subscribe({
      next: (data) => {
        this.medias = data ?? [];
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMsg = 'Ocurrió un error al cargar los registros.';
        this.loading = false;
      }
    });
  }

  editar(id?: number): void {
    if (!id) return;
    this.router.navigate(['/edit', id]);
  }

  eliminar(id?: number): void {
    if (!id) return;
    const ok = confirm('¿Seguro que deseas eliminar este registro?');
    if (!ok) return;

    this.mediaService.delete(id).subscribe({
      next: () => {
        this.successMsg = 'Eliminado correctamente.';
        this.cargarMedias();
      },
      error: (err) => {
        console.error(err);
        this.errorMsg = 'No se pudo eliminar.';
      }
    });
  }

  cerrarMensajes(): void {
    this.successMsg = '';
    this.errorMsg = '';
  }

  get mediasFiltradas(): Media[] {
    const q = this.filtro.trim().toLowerCase();
    if (!q) return this.medias;

    return this.medias.filter(m =>
      (m.titulo ?? '').toLowerCase().includes(q) ||
      (m.tipo ?? '').toLowerCase().includes(q) ||
      (m.estado ?? '').toLowerCase().includes(q)
    );
  }
}