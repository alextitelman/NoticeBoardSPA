import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Notice } from '../models/notice';

@Injectable({
  providedIn: 'root'
})
export class NoticeService {

  private apiUrl = 'http://localhost:4200/api/notice'; 

  constructor(private http: HttpClient) { }

  getAll(): Observable<Notice[]> {
    return this.http.get<Notice[]>(this.apiUrl);
  }

  get(id: number): Observable<Notice> {
    return this.http.get<Notice>(`${this.apiUrl}/${id}`);
  }

  create(notice: Notice): Observable<Notice> {
    return this.http.post<Notice>(this.apiUrl, notice);
  }

  update(id: number, notice: Notice): Observable<Notice> {
    return this.http.put<Notice>(`${this.apiUrl}/${id}`, notice);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
