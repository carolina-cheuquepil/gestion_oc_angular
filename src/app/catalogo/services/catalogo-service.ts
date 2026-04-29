import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CentroGestion } from '../models/centro-gestion';
import { CondicionCompra } from '../models/condicion-compra';
import { Moneda } from '../models/moneda';
import { EstadoOc } from '../models/estado-oc';
import { ConceptoGasto } from '../models/concepto-gasto';
import { CuentaContable } from '../models/cuenta-contable';
import { Proyecto } from '../models/proyecto';

@Injectable({
  providedIn: 'root',
})
export class CatalogoService {
  private baseUrl = '/api/catalogo';

  constructor(private http: HttpClient) {}

  getCentrosGestion(): Observable<CentroGestion[]> {
    return this.http.get<CentroGestion[]>(`${this.baseUrl}/centros-gestion`);
  }

  getCondicionesCompra(): Observable<CondicionCompra[]> {
    return this.http.get<CondicionCompra[]>(`${this.baseUrl}/condiciones-compra`);
  }

  getMonedas(): Observable<Moneda[]> {
    return this.http.get<Moneda[]>(`${this.baseUrl}/monedas`);
  }

  getEstadosOc(): Observable<EstadoOc[]> {
    return this.http.get<EstadoOc[]>(`${this.baseUrl}/estados-oc`);
  }

  getConceptosGasto(): Observable<ConceptoGasto[]> {
    return this.http.get<ConceptoGasto[]>(`${this.baseUrl}/conceptos-gasto`);
  }

  getCuentasContables(): Observable<CuentaContable[]> {
    return this.http.get<CuentaContable[]>(`${this.baseUrl}/cuentas-contables`);
  }

  getProyectos(): Observable<Proyecto[]> {
    return this.http.get<Proyecto[]>(`${this.baseUrl}/proyectos`);
  }
}
