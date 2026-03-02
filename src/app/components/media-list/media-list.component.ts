import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaService } from '../../services/media.service';
import { Media } from '../../models/media';

@Component({
  selector: 'app-media-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './media-list.component.html'
})
export class MediaListComponent implements OnInit {

  medias: Media[] = [];

  constructor(private mediaService: MediaService) {}

  ngOnInit(): void {
    this.cargarMedias();
  }

  cargarMedias(): void {
    this.mediaService.getAll().subscribe(data => {
      this.medias = data;
    });
  }
}
