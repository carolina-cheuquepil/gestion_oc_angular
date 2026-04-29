import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Proveedor } from '../models/proveedor';
import { ProveedorProducto } from '../models/proveedor-producto';

export interface ProveedorFormData {
  nombre: string;
  razonSocial: string;
  rutNumero: number | null;
  rutDv: string;
  activa: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class ProveedorService {

  private apiUrl = '/api/proveedores';

  constructor(private http: HttpClient) {}

  getProveedores(): Observable<Proveedor[]> {
    return this.http.get<Proveedor[]>(this.apiUrl);
  }

  createProveedor(data: ProveedorFormData): Observable<Proveedor> {
    return this.http.post<Proveedor>(this.apiUrl, data);
  }

  updateProveedor(id: number, data: ProveedorFormData): Observable<Proveedor> {
    return this.http.put<Proveedor>(`${this.apiUrl}/${id}`, data);
  }

  deleteProveedor(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getProductosPorProveedor(proveedorId: number): Observable<ProveedorProducto[]> {
    return this.http.get<ProveedorProducto[]>(`${this.apiUrl}/${proveedorId}/productos`);
  }

  vincularProducto(proveedorId: number, productoId: number): Observable<ProveedorProducto> {
    return this.http.post<ProveedorProducto>(`${this.apiUrl}/${proveedorId}/productos`, {
      producto: { productoId }
    });
  }

  desvincularProducto(proveedorProductoId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/productos/${proveedorProductoId}`);
  }
}
