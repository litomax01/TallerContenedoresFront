import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Media } from '../models/media';

@Injectable({ providedIn: 'root' })
export class MediaService {
  private apiUrl = '/api/media';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Media[]> {
    return this.http.get<Media[]>(this.apiUrl);
  }

  getById(id: number): Observable<Media> {
    return this.http.get<Media>(`${this.apiUrl}/${id}`);
  }

  create(media: Media): Observable<HttpResponse<string>> {
    return this.http.post(this.apiUrl, media, { observe: 'response', responseType: 'text' });
  }

  update(id: number, media: Media): Observable<HttpResponse<string>> {
    return this.http.put(`${this.apiUrl}/${id}`, media, { observe: 'response', responseType: 'text' });
  }

  delete(id: number): Observable<HttpResponse<string>> {
    return this.http.delete(`${this.apiUrl}/${id}`, { observe: 'response', responseType: 'text' });
  }
}