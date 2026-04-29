import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProveedorContacto } from '../models/proveedor-contacto';

export interface ContactoFormData {
  nombres: string;
  apellidos: string;
  email: string;
  celular: string;
  esPrincipal: boolean;
  activo: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class ProveedorContactoService {
  private apiUrl = '/api/proveedores';

  constructor(private http: HttpClient) {}

  getContactosPorProveedor(proveedorId: number): Observable<ProveedorContacto[]> {
    return this.http.get<ProveedorContacto[]>(`${this.apiUrl}/${proveedorId}/contactos`);
  }

  createContacto(proveedorId: number, data: ContactoFormData): Observable<ProveedorContacto> {
    return this.http.post<ProveedorContacto>(`${this.apiUrl}/${proveedorId}/contactos`, {
      contacto: {
        nombres: data.nombres,
        apellidos: data.apellidos,
        email: data.email,
        celular: data.celular,
      },
      esPrincipal: data.esPrincipal,
      activo: data.activo,
    });
  }

  updateContacto(proveedorId: number, proveedorContactoId: number, data: ContactoFormData): Observable<ProveedorContacto> {
    return this.http.put<ProveedorContacto>(`${this.apiUrl}/${proveedorId}/contactos/${proveedorContactoId}`, {
      contacto: {
        nombres: data.nombres,
        apellidos: data.apellidos,
        email: data.email,
        celular: data.celular,
      },
      esPrincipal: data.esPrincipal,
      activo: data.activo,
    });
  }

  deleteContacto(proveedorId: number, proveedorContactoId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${proveedorId}/contactos/${proveedorContactoId}`);
  }
}
