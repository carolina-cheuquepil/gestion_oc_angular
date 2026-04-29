import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Empresa } from '../models/empresa';
import { Sucursal } from '../models/sucursal';

@Injectable({
  providedIn: 'root',
})
export class EmpresaService {
  private apiUrl = '/api/empresas';

  constructor(private http: HttpClient) {}

  getEmpresas(): Observable<Empresa[]> {
    return this.http.get<Empresa[]>(this.apiUrl);
  }

  getSucursalesPorEmpresa(empresaId: number): Observable<Sucursal[]> {
    return this.http.get<Sucursal[]>(`/api/sucursales/empresa/${empresaId}`);
  }
}