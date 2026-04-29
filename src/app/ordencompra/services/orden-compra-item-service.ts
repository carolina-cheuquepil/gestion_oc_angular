import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { OrdenCompraItem } from '../models/orden-compra-item';
import { CrearOrdenCompraItemDto } from '../models/crear-orden-compra-item-dto';

@Injectable({
  providedIn: 'root',
})
export class OrdenCompraItemService {
  private baseUrl = '/api/ordenes-compra';

  constructor(private http: HttpClient) {}

  listarItems(ocId: number): Observable<OrdenCompraItem[]> {
    return this.http.get<OrdenCompraItem[]>(`${this.baseUrl}/${ocId}/items`);
  }

  crearItem(ocId: number, dto: CrearOrdenCompraItemDto): Observable<OrdenCompraItem> {
    return this.http.post<OrdenCompraItem>(`${this.baseUrl}/${ocId}/items`, dto);
  }

  actualizarItem(ocId: number, itemId: number, dto: CrearOrdenCompraItemDto): Observable<OrdenCompraItem> {
    return this.http.put<OrdenCompraItem>(`${this.baseUrl}/${ocId}/items/${itemId}`, dto);
  }

  eliminarItem(ocId: number, itemId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${ocId}/items/${itemId}`);
  }
}
