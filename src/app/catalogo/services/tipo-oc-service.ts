import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TipoOC } from '../models/tipo-oc';

@Injectable({
  providedIn: 'root',
})
export class TipoOcService {
  private apiUrl = '/api/catalogo/tipos-oc';

  constructor(private http: HttpClient) {}

  getTiposOc(): Observable<TipoOC[]> {
    return this.http.get<TipoOC[]>(this.apiUrl);
  }
}
