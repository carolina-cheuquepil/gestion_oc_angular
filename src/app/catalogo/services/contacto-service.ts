import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Contacto } from '../models/contacto';

export interface ContactoFormData {
  nombres: string;
  apellidos: string;
  email: string;
  celular: string;
}

@Injectable({
  providedIn: 'root',
})
export class ContactoService {
  private apiUrl = '/api/contactos';

  constructor(private http: HttpClient) {}

  getContactos(): Observable<Contacto[]> {
    return this.http.get<Contacto[]>(this.apiUrl);
  }

  createContacto(data: ContactoFormData): Observable<Contacto> {
    return this.http.post<Contacto>(this.apiUrl, data);
  }

  updateContacto(id: number, data: ContactoFormData): Observable<Contacto> {
    return this.http.put<Contacto>(`${this.apiUrl}/${id}`, data);
  }

  deleteContacto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
