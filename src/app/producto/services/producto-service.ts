import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto';

export interface ProductoFormData {
  productoNombre: string;
  descripcion: string;
  sku: string;
  tipoProductoId: number | null;
  marcaId: number | null;
  uomId: number | null;
  cuentaContableId: number | null;
  conceptoGastoId: number | null;
}

@Injectable({
  providedIn: 'root',
})
export class ProductoService {
  private apiUrl = '/api/productos';

  constructor(private http: HttpClient) {}

  getProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.apiUrl);
  }

  createProducto(data: ProductoFormData): Observable<Producto> {
    return this.http.post<Producto>(this.apiUrl, this.buildPayload(data));
  }

  updateProducto(id: number, data: ProductoFormData): Observable<Producto> {
    return this.http.put<Producto>(`${this.apiUrl}/${id}`, this.buildPayload(data));
  }

  deleteProducto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  private buildPayload(data: ProductoFormData): object {
    return {
      productoNombre: data.productoNombre,
      descripcion: data.descripcion,
      sku: data.sku,
      tipoProducto: data.tipoProductoId ? { tipoProductoId: data.tipoProductoId } : null,
      marca: data.marcaId ? { marcaId: data.marcaId } : null,
      uom: data.uomId ? { uomId: data.uomId } : null,
      cuentaContable: data.cuentaContableId ? { cuentaId: data.cuentaContableId } : null,
      conceptoGasto: data.conceptoGastoId ? { conceptoGastoId: data.conceptoGastoId } : null,
    };
  }
}
