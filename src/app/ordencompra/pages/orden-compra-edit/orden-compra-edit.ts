import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs';

import { TipoOC } from '../../../catalogo/models/tipo-oc';
import { Usuario } from '../../../empresa/models/usuario';
import { Empresa } from '../../../empresa/models/empresa';
import { Proveedor } from '../../../proveedor/models/proveedor';
import { ProveedorContacto } from '../../../proveedor/models/proveedor-contacto';
import { CentroGestion } from '../../../catalogo/models/centro-gestion';
import { CondicionCompra } from '../../../catalogo/models/condicion-compra';
import { Moneda } from '../../../catalogo/models/moneda';
import { EstadoOc } from '../../../catalogo/models/estado-oc';

import { TipoOcService } from '../../../catalogo/services/tipo-oc-service';
import { UsuarioService } from '../../../empresa/services/usuario-service';
import { EmpresaService } from '../../../empresa/services/empresa-service';
import { ProveedorService } from '../../../proveedor/services/proveedor-service';
import { ProveedorContactoService } from '../../../proveedor/services/proveedor-contacto-service';
import { CatalogoService } from '../../../catalogo/services/catalogo-service';
import { OrdenCompraService } from '../../services/orden-compra-service';
import { CrearOrdenCompraDto } from '../../models/crear-orden-compra-dto';

@Component({
  selector: 'app-orden-compra-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './orden-compra-edit.html',
  styleUrl: './orden-compra-edit.css',
})
export class OrdenCompraEdit implements OnInit {

  ocId = 0;
  cargando = true;
  errorCarga = '';

  tiposOc: TipoOC[] = [];
  usuarios: Usuario[] = [];
  empresas: Empresa[] = [];
  proveedores: Proveedor[] = [];
  contactos: ProveedorContacto[] = [];
  centrosGestion: CentroGestion[] = [];
  condicionesCompra: CondicionCompra[] = [];
  monedas: Moneda[] = [];
  estadosOc: EstadoOc[] = [];

  guardando = false;
  error = '';
  exito = false;

  empresaCodigo = '';
  empresaEncontrada: Empresa | null = null;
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
  estadoOcId = 0;
  observacion = '';

  constructor(
    private route: ActivatedRoute,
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
    this.ocId = Number(this.route.snapshot.paramMap.get('id'));

    forkJoin({
      tiposOc: this.tipoOcService.getTiposOc(),
      usuarios: this.usuarioService.getUsuarios(),
      empresas: this.empresaService.getEmpresas(),
      proveedores: this.proveedorService.getProveedores(),
      centrosGestion: this.catalogoService.getCentrosGestion(),
      condicionesCompra: this.catalogoService.getCondicionesCompra(),
      monedas: this.catalogoService.getMonedas(),
      estadosOc: this.catalogoService.getEstadosOc(),
      orden: this.ordenCompraService.getOrdenCompra(this.ocId),
    }).subscribe({
      next: (results) => {
        this.tiposOc = results.tiposOc;
        this.usuarios = results.usuarios;
        this.empresas = results.empresas;
        this.proveedores = results.proveedores;
        this.centrosGestion = results.centrosGestion;
        this.condicionesCompra = results.condicionesCompra;
        this.monedas = results.monedas;
        this.estadosOc = results.estadosOc;
        this.poblarFormulario(results.orden);
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('[OrdenCompraEdit] Error al cargar datos:', err);
        this.errorCarga = 'No se pudieron cargar los datos de la orden de compra';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  private poblarFormulario(orden: any): void {
    this.tipoOcId = orden.tipoOc?.tipoOcId ?? 0;
    this.fechaEmision = orden.fechaEmision?.substring(0, 10) ?? '';
    this.usuarioSolicitanteId = orden.usuarioSolicitante?.usuarioId ?? 0;
    this.condicionCompraId = orden.condicionCompra?.condicionCompraId ?? 0;
    this.monedaId = orden.moneda?.monedaId ?? 0;
    this.centroGestionId = orden.centroGestion?.centroGestionId ?? 0;
    this.estadoOcId = orden.estado?.estadoOcId ?? 0;
    this.observacion = orden.observacion ?? '';

    if (orden.empresa) {
      this.empresaEncontrada = orden.empresa;
      this.empresaId = orden.empresa.empresaId;
      this.empresaCodigo = orden.empresa.codigoEmpresa?.toString() ?? '';
    }

    if (orden.proveedor) {
      this.proveedorEncontrado = orden.proveedor;
      this.proveedorId = orden.proveedor.proveedorId;
      this.proveedorRut = `${orden.proveedor.rutNumero}-${orden.proveedor.rutDv}`;
      this.proveedorContactoService.getContactosPorProveedor(orden.proveedor.proveedorId)
        .subscribe(contactos => {
          this.contactos = contactos;
          this.proveedorContactoId = orden.proveedorContacto?.proveedorContactoId;
          this.cdr.markForCheck();
        });
    }
  }

  onEmpresaCodigoChange(codigo: string): void {
    const encontrada = this.empresas.find(
      e => e.codigoEmpresa.toString().toLowerCase() === codigo.trim().toLowerCase()
    ) ?? null;
    this.empresaEncontrada = encontrada;
    this.empresaId = encontrada ? encontrada.empresaId : 0;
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
      this.proveedorContactoService.getContactosPorProveedor(proveedorId)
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
      estado: { estadoOcId: this.estadoOcId },
    };

    this.ordenCompraService.actualizarOrdenCompra(this.ocId, dto).subscribe({
      next: (response) => {
        this.guardando = false;
        this.exito = true;
        this.cdr.markForCheck();
        setTimeout(() => this.router.navigate(['/ordenes-compra']), 1500);
      },
      error: (err) => {
        console.error('[OrdenCompraEdit] Error al actualizar OC:', err);
        this.error = 'No se pudo actualizar la orden de compra';
        this.guardando = false;
        this.cdr.markForCheck();
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/ordenes-compra']);
  }
}
