import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrdenCompra } from '../models/orden-compra';
import { CrearOrdenCompraDto } from '../models/crear-orden-compra-dto';

@Injectable({
  providedIn: 'root',
})
export class OrdenCompraService {
  private apiUrl = '/api/ordenes-compra';

  constructor(private http: HttpClient) {}

  getOrdenesCompra(): Observable<OrdenCompra[]> {
    return this.http.get<OrdenCompra[]>(this.apiUrl);
  }

  getOrdenCompra(id: number): Observable<OrdenCompra> {
    return this.http.get<OrdenCompra>(`${this.apiUrl}/${id}`);
  }

  crearOrdenCompra(dto: CrearOrdenCompraDto): Observable<OrdenCompra> {
    return this.http.post<OrdenCompra>(this.apiUrl, dto);
  }

  actualizarOrdenCompra(id: number, dto: CrearOrdenCompraDto): Observable<OrdenCompra> {
    return this.http.put<OrdenCompra>(`${this.apiUrl}/${id}`, dto);
  }

  eliminarOrdenCompra(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
