import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { TipoOC } from '../../../catalogo/models/tipo-oc';
import { Usuario } from '../../../empresa/models/usuario';
import { Empresa } from '../../../empresa/models/empresa';
import { Proveedor } from '../../../proveedor/models/proveedor';
import { ProveedorContacto } from '../../../proveedor/models/proveedor-contacto';
import { CentroGestion } from '../../../catalogo/models/centro-gestion';
import { CondicionCompra } from '../../../catalogo/models/condicion-compra';
import { Moneda } from '../../../catalogo/models/moneda';

import { TipoOcService } from '../../../catalogo/services/tipo-oc-service';
import { UsuarioService } from '../../../empresa/services/usuario-service';
import { EmpresaService } from '../../../empresa/services/empresa-service';
import { ProveedorService } from '../../../proveedor/services/proveedor-service';
import { ProveedorContactoService } from '../../../proveedor/services/proveedor-contacto-service';
import { CatalogoService } from '../../../catalogo/services/catalogo-service';
import { OrdenCompraService } from '../../services/orden-compra-service';
import { CrearOrdenCompraDto } from '../../models/crear-orden-compra-dto';

@Component({
  selector: 'app-orden-compra-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './orden-compra-form.html',
  styleUrl: './orden-compra-form.css',
})
export class OrdenCompraForm implements OnInit {

  tiposOc: TipoOC[] = [];
  usuarios: Usuario[] = [];
  empresas: Empresa[] = [];
  proveedores: Proveedor[] = [];
  contactos: ProveedorContacto[] = [];
  centrosGestion: CentroGestion[] = [];
  condicionesCompra: CondicionCompra[] = [];
  monedas: Moneda[] = [];

  guardando = false;
  error = '';
  exito = false;

  empresaCodigo = '';
  empresaEncontrada: Empresa | null = null;

  onEmpresaCodigoChange(codigo: string): void {
    const encontrada = this.empresas.find(
      e => e.codigoEmpresa.toString().toLowerCase() === codigo.trim().toLowerCase()
    ) ?? null;
    this.empresaEncontrada = encontrada;
    this.empresaId = encontrada ? encontrada.empresaId : 0;
  }

  empresaId = 0;
  tipoOcId = 0;
  fechaEmision = '';
  usuarioSolicitanteId = 0;
  proveedorRut = '';
  proveedorEncontrado: Proveedor | null = null;
  proveedorId = 0;
  proveedorContactoId: number | undefined = undefined;
  condicionCompraId = 0;
  monedaId = 0;
  centroGestionId = 0;

  constructor(
    private tipoOcService: TipoOcService,
    private usuarioService: UsuarioService,
    private empresaService: EmpresaService,
    private proveedorService: ProveedorService,
    private proveedorContactoService: ProveedorContactoService,
    private catalogoService: CatalogoService,
    private ordenCompraService: OrdenCompraService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.tipoOcService.getTiposOc().subscribe(data => { this.tiposOc = data; this.cdr.markForCheck(); });
    this.usuarioService.getUsuarios().subscribe(data => { this.usuarios = data; this.cdr.markForCheck(); });
    this.empresaService.getEmpresas().subscribe(data => { this.empresas = data; this.cdr.markForCheck(); });
    this.proveedorService.getProveedores().subscribe(data => { this.proveedores = data; this.cdr.markForCheck(); });
    this.catalogoService.getCentrosGestion().subscribe(data => { this.centrosGestion = data; this.cdr.markForCheck(); });
    this.catalogoService.getCondicionesCompra().subscribe(data => { this.condicionesCompra = data; this.cdr.markForCheck(); });
    this.catalogoService.getMonedas().subscribe(data => { this.monedas = data; this.cdr.markForCheck(); });
  }

  onProveedorRutChange(rut: string): void {
    const limpio = rut.trim().replace(/\./g, '').replace(/-/g, '').toLowerCase();
    const encontrado = this.proveedores.find(p => {
      const rutCompleto = `${p.rutNumero}${p.rutDv.toLowerCase()}`;
      const rutSoloNumero = p.rutNumero.toString();
      return rutCompleto === limpio || rutSoloNumero === limpio;
    }) ?? null;
    this.proveedorEncontrado = encontrado;
    const nuevoId = encontrado ? encontrado.proveedorId : 0;
    this.proveedorId = nuevoId;
    this.onProveedorChange(nuevoId);
  }

  onProveedorChange(proveedorId: number): void {
    this.contactos = [];
    this.proveedorContactoId = undefined;
    if (proveedorId) {
      this.proveedorContactoService
        .getContactosPorProveedor(proveedorId)
        .subscribe(data => { this.contactos = data; this.cdr.markForCheck(); });
    }
  }

  guardar(): void {
    this.guardando = true;
    this.error = '';

    const dto: CrearOrdenCompraDto = {
      empresa: { empresaId: this.empresaId },
      tipoOc: { tipoOcId: this.tipoOcId },
      fechaEmision: this.fechaEmision,
      usuarioSolicitante: { usuarioId: this.usuarioSolicitanteId },
      proveedor: { proveedorId: this.proveedorId },
      proveedorContacto: this.proveedorContactoId ? { proveedorContactoId: this.proveedorContactoId } : undefined,
      condicionCompra: { condicionCompraId: this.condicionCompraId },
      moneda: { monedaId: this.monedaId },
      centroGestion: { centroGestionId: this.centroGestionId },
      estado: { estadoOcId: 2 },
    };

    this.ordenCompraService.crearOrdenCompra(dto).subscribe({
      next: (oc) => {
        this.guardando = false;
        this.exito = true;
        this.cdr.markForCheck();
        setTimeout(() => this.router.navigate(['/ordenes-compra', oc.ocId, 'items']), 1500);
      },
      error: (err) => {
        console.error('Error al crear OC', err);
        this.error = 'No se pudo crear la orden de compra';
        this.guardando = false;
        this.cdr.markForCheck();
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/ordenes-compra']);
  }
}
