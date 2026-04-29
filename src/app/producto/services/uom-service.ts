import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Uom } from '../models/uom';

@Injectable({
  providedIn: 'root',
})
export class UomService {
  private apiUrl = '/api/productos/uom';

  constructor(private http: HttpClient) {}

  getUoms(): Observable<Uom[]> {
    return this.http.get<Uom[]>(this.apiUrl);
  }
}
