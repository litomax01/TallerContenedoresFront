import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Media } from '../models/media';

@Injectable({
  providedIn: 'root'
})
export class MediaService {

  private apiUrl = 'http://localhost:8081/api/media';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Media[]> {
    return this.http.get<Media[]>(this.apiUrl);
  }

  create(media: Media): Observable<Media> {
    return this.http.post<Media>(this.apiUrl, media);
  }
}
