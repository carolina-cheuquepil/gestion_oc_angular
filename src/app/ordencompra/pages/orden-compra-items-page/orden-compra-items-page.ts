import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { forkJoin, switchMap, map } from 'rxjs';
import { OrdenCompraItem } from '../../models/orden-compra-item';
import { CrearOrdenCompraItemDto } from '../../models/crear-orden-compra-item-dto';
import { OrdenCompra } from '../../models/orden-compra';
import { OrdenCompraItemService } from '../../services/orden-compra-item-service';
import { OrdenCompraService } from '../../services/orden-compra-service';
import { CatalogoService } from '../../../catalogo/services/catalogo-service';
import { ProductoService } from '../../../producto/services/producto-service';
import { ProveedorService } from '../../../proveedor/services/proveedor-service';
import { MarcaService } from '../../../producto/services/marca-service';
import { TipoProductoService } from '../../../producto/services/tipo-producto-service';
import { UomService } from '../../../producto/services/uom-service';
import { ConceptoGasto } from '../../../catalogo/models/concepto-gasto';
import { CuentaContable } from '../../../catalogo/models/cuenta-contable';
import { Proyecto } from '../../../catalogo/models/proyecto';
import { Producto } from '../../../producto/models/producto';
import { Marca } from '../../../producto/models/marca';
import { TipoProducto } from '../../../producto/models/tipo-producto';
import { Uom } from '../../../producto/models/uom';
import { ProveedorProducto } from '../../../proveedor/models/proveedor-producto';

@Component({
  selector: 'app-orden-compra-items-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './orden-compra-items-page.html',
  styleUrl: './orden-compra-items-page.css',
})
export class OrdenCompraItemsPage implements OnInit {

  ocId = 0;
  oc: OrdenCompra | null = null;
  items: OrdenCompraItem[] = [];

  proveedorProductos: ProveedorProducto[] = [];
  todosProductos: Producto[] = [];
  conceptosGasto: ConceptoGasto[] = [];
  cuentasContables: CuentaContable[] = [];
  proyectos: Proyecto[] = [];
  marcas: Marca[] = [];
  tiposProducto: TipoProducto[] = [];
  uoms: Uom[] = [];

  cargando = true;
  cargandoCatalogos = true;
  error = '';
  errorForm = '';
  exito = '';
  guardando = false;

  productoId = 0;
  conceptoGastoId = 0;
  cuentaContableId = 0;
  proyectoId = 0;
  descripcion = '';
  cantidad: number | null = null;
  precioUnitario: number | null = null;
  descuentoPorcentaje = 0;
  afectaIva = true;
  ivaPorcentaje = 19;
  observacion = '';

  itemEditando: OrdenCompraItem | null = null;
  itemAEliminar: OrdenCompraItem | null = null;
  eliminando = false;
  errorEliminar = '';

  mostrarModalProducto = false;
  modoModal: 'vincular' | 'nuevo' = 'vincular';
  productoVincularId = 0;
  guardandoProducto = false;
  errorModalProducto = '';
  formNuevoProducto = {
    productoNombre: '',
    descripcion: '',
    sku: '',
    tipoProductoId: null as number | null,
    marcaId: null as number | null,
    uomId: null as number | null,
    cuentaContableId: null as number | null,
    conceptoGastoId: null as number | null,
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private itemService: OrdenCompraItemService,
    private ocService: OrdenCompraService,
    private catalogoService: CatalogoService,
    private productoService: ProductoService,
    private proveedorService: ProveedorService,
    private marcaService: MarcaService,
    private tipoProductoService: TipoProductoService,
    private uomService: UomService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.ocId = Number(this.route.snapshot.paramMap.get('ocId'));
    this.cargarOcYDatos();
  }

  cargarOcYDatos(): void {
    this.ocService.getOrdenCompra(this.ocId).subscribe({
      next: (oc) => {
        this.oc = oc;
        this.afectaIva = oc.tipoOc?.afectaIva ?? true;
        this.cdr.markForCheck();
        this.cargarCatalogos();
        this.listarItems();
      },
      error: (err) => {
        console.error('Error al cargar la OC', err);
        this.error = 'No se pudo cargar la orden de compra';
        this.cargando = false;
        this.cargandoCatalogos = false;
        this.cdr.markForCheck();
      }
    });
  }

  cargarCatalogos(): void {
    const proveedorId = this.oc!.proveedor.proveedorId;
    forkJoin({
      proveedorProductos: this.proveedorService.getProductosPorProveedor(proveedorId),
      todosProductos: this.productoService.getProductos(),
      conceptosGasto: this.catalogoService.getConceptosGasto(),
      cuentasContables: this.catalogoService.getCuentasContables(),
      proyectos: this.catalogoService.getProyectos(),
      marcas: this.marcaService.getMarcas(),
      tiposProducto: this.tipoProductoService.getTiposProducto(),
      uoms: this.uomService.getUoms(),
    }).subscribe({
      next: (data) => {
        this.proveedorProductos = data.proveedorProductos;
        this.todosProductos = data.todosProductos;
        this.conceptosGasto = data.conceptosGasto;
        this.cuentasContables = data.cuentasContables;
        this.proyectos = data.proyectos;
        this.marcas = data.marcas;
        this.tiposProducto = data.tiposProducto;
        this.uoms = data.uoms;
        this.cargandoCatalogos = false;
        this.cdr.markForCheck();
        if (this.proveedorProductos.length === 0) {
          this.abrirModalProducto();
        }
      },
      error: (err) => {
        console.error('Error al cargar catálogos', err);
        this.cargandoCatalogos = false;
        this.cdr.markForCheck();
      }
    });
  }

  listarItems(): void {
    this.cargando = true;
    this.itemService.listarItems(this.ocId).subscribe({
      next: (data) => {
        this.items = data;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error al cargar ítems', err);
        this.error = 'No se pudieron cargar los ítems de la orden de compra';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  get productos(): Producto[] {
    return this.proveedorProductos.map(pp => pp.producto);
  }

  get productosNoVinculados(): Producto[] {
    const vinculadosIds = new Set(this.proveedorProductos.map(pp => pp.producto.productoId));
    return this.todosProductos.filter(p => !vinculadosIds.has(p.productoId));
  }

  get productoSeleccionado(): Producto | null {
    return this.productos.find(p => p.productoId === this.productoId) ?? null;
  }

  get esActivoFijo(): boolean {
    return this.productoSeleccionado?.tipoProducto?.nombre?.toLowerCase().includes('activo fijo') ?? false;
  }

  get esGasto(): boolean {
    return this.productoSeleccionado != null && !this.esActivoFijo;
  }

  get esActivoFijoModal(): boolean {
    const tipo = this.tiposProducto.find(t => t.tipoProductoId === this.formNuevoProducto.tipoProductoId);
    return tipo?.nombre?.toLowerCase().includes('activo fijo') ?? false;
  }

  get subtotalNetoPreview(): number {
    if (!this.cantidad || !this.precioUnitario) return 0;
    const factor = 1 - (this.descuentoPorcentaje ?? 0) / 100;
    return Math.round(this.cantidad * this.precioUnitario * factor * 100) / 100;
  }

  get subtotalIvaPreview(): number {
    if (!this.afectaIva) return 0;
    return Math.round(this.subtotalNetoPreview * (this.ivaPorcentaje ?? 0) / 100 * 100) / 100;
  }

  get subtotalTotalPreview(): number {
    return Math.round((this.subtotalNetoPreview + this.subtotalIvaPreview) * 100) / 100;
  }

  get totalSubtotalNeto(): number {
    return this.items.reduce((sum, i) => sum + i.subtotalNeto, 0);
  }

  get totalSubtotalIva(): number {
    return this.items.reduce((sum, i) => sum + i.subtotalIva, 0);
  }

  get totalSubtotalTotal(): number {
    return this.items.reduce((sum, i) => sum + i.subtotalTotal, 0);
  }

  onProductoChange(): void {
    const producto = this.productoSeleccionado;
    this.conceptoGastoId = producto?.conceptoGasto?.conceptoGastoId ?? 0;
    this.cuentaContableId = producto?.cuentaContable?.cuentaId ?? 0;
  }

  onTipoProductoModalChange(): void {
    this.formNuevoProducto.cuentaContableId = null;
    this.formNuevoProducto.conceptoGastoId = null;
  }

  imputacionItem(item: OrdenCompraItem): string {
    if (item.cuentaContable) return `CC: ${item.cuentaContable.codigo} — ${item.cuentaContable.nombre}`;
    if (item.conceptoGasto) return `CG: ${item.conceptoGasto.codigo} — ${item.conceptoGasto.nombre}`;
    return '—';
  }

  editarItem(item: OrdenCompraItem): void {
    this.itemEditando = item;
    this.productoId = item.producto?.productoId ?? 0;
    this.conceptoGastoId = item.conceptoGasto?.conceptoGastoId ?? 0;
    this.cuentaContableId = item.cuentaContable?.cuentaId ?? 0;
    this.proyectoId = item.proyecto?.proyectoId ?? 0;
    this.descripcion = item.descripcion;
    this.cantidad = item.cantidad;
    this.precioUnitario = item.precioUnitario;
    this.descuentoPorcentaje = item.descuentoPorcentaje;
    this.afectaIva = item.afectaIva;
    this.ivaPorcentaje = item.ivaPorcentaje;
    this.observacion = item.observacion ?? '';
    this.errorForm = '';
    this.exito = '';
  }

  cancelarEdicion(): void {
    this.itemEditando = null;
    this.limpiarFormulario();
  }

  guardarItem(): void {
    if (!this.descripcion.trim()) { this.errorForm = 'La descripción es obligatoria'; return; }
    if (!this.cantidad || this.cantidad <= 0) { this.errorForm = 'La cantidad debe ser mayor a 0'; return; }
    if (!this.precioUnitario || this.precioUnitario <= 0) { this.errorForm = 'El precio unitario debe ser mayor a 0'; return; }
    if (this.esActivoFijo && !this.cuentaContableId) { this.errorForm = 'Debe seleccionar una cuenta contable para productos Activo Fijo'; return; }
    if (this.esGasto && !this.conceptoGastoId) { this.errorForm = 'Debe seleccionar un concepto de gasto para productos de tipo Gasto'; return; }

    const dto: CrearOrdenCompraItemDto = {
      descripcion: this.descripcion.trim(),
      cantidad: this.cantidad,
      precioUnitario: this.precioUnitario,
      descuentoPorcentaje: this.descuentoPorcentaje ?? 0,
      afectaIva: this.afectaIva,
      ivaPorcentaje: this.afectaIva ? (this.ivaPorcentaje ?? 19) : 0,
    };

    if (this.productoId) dto.producto = { productoId: this.productoId };
    if (this.esGasto && this.conceptoGastoId) dto.conceptoGasto = { conceptoGastoId: this.conceptoGastoId };
    if (this.esActivoFijo && this.cuentaContableId) dto.cuentaContable = { cuentaId: this.cuentaContableId };
    if (this.proyectoId) dto.proyecto = { proyectoId: this.proyectoId };
    if (this.observacion.trim()) dto.observacion = this.observacion.trim();

    this.guardando = true;
    this.errorForm = '';

    if (this.itemEditando) {
      dto.nroLinea = this.itemEditando.nroLinea;
      this.itemService.actualizarItem(this.ocId, this.itemEditando.ocItemId, dto).subscribe({
        next: () => {
          this.exito = 'Ítem actualizado correctamente';
          this.guardando = false;
          this.itemEditando = null;
          this.limpiarFormulario();
          this.listarItems();
        },
        error: (err) => {
          console.error('Error al actualizar ítem', err);
          this.errorForm = err?.error?.message ?? 'No se pudo actualizar el ítem';
          this.guardando = false;
          this.cdr.markForCheck();
        }
      });
    } else {
      this.itemService.crearItem(this.ocId, dto).subscribe({
        next: () => {
          this.exito = 'Ítem agregado correctamente';
          this.guardando = false;
          this.limpiarFormulario();
          this.listarItems();
        },
        error: (err) => {
          console.error('Error al crear ítem', err);
          this.errorForm = err?.error?.message ?? 'No se pudo agregar el ítem';
          this.guardando = false;
          this.cdr.markForCheck();
        }
      });
    }
  }

  confirmarEliminar(item: OrdenCompraItem): void {
    this.itemAEliminar = item;
    this.errorEliminar = '';
  }

  cancelarEliminar(): void {
    this.itemAEliminar = null;
    this.errorEliminar = '';
  }

  eliminar(): void {
    if (!this.itemAEliminar) return;
    this.eliminando = true;
    this.itemService.eliminarItem(this.ocId, this.itemAEliminar.ocItemId).subscribe({
      next: () => {
        this.eliminando = false;
        this.itemAEliminar = null;
        this.listarItems();
      },
      error: (err) => {
        console.error('Error al eliminar ítem', err);
        this.errorEliminar = 'No se pudo eliminar el ítem';
        this.eliminando = false;
        this.cdr.markForCheck();
      }
    });
  }

  finalizarOC(): void {
    this.router.navigate(['/ordenes-compra']);
  }

  scrollAlFormulario(): void {
    document.querySelector('.form-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  limpiarFormulario(): void {
    this.productoId = 0;
    this.conceptoGastoId = 0;
    this.cuentaContableId = 0;
    this.proyectoId = 0;
    this.descripcion = '';
    this.cantidad = null;
    this.precioUnitario = null;
    this.descuentoPorcentaje = 0;
    this.afectaIva = this.oc?.tipoOc?.afectaIva ?? true;
    this.ivaPorcentaje = 19;
    this.observacion = '';
    this.errorForm = '';
  }

  abrirModalProducto(): void {
    this.modoModal = 'vincular';
    this.productoVincularId = 0;
    this.formNuevoProducto = {
      productoNombre: '',
      descripcion: '',
      sku: '',
      tipoProductoId: null,
      marcaId: null,
      uomId: null,
      cuentaContableId: null,
      conceptoGastoId: null,
    };
    this.errorModalProducto = '';
    this.mostrarModalProducto = true;
  }

  cerrarModalProducto(): void {
    this.mostrarModalProducto = false;
    this.errorModalProducto = '';
    this.guardandoProducto = false;
  }

  guardarModalProducto(): void {
    if (this.modoModal === 'vincular') {
      if (!this.productoVincularId) { this.errorModalProducto = 'Debe seleccionar un producto'; return; }
      this.guardandoProducto = true;
      this.errorModalProducto = '';
      this.proveedorService.vincularProducto(this.oc!.proveedor.proveedorId, this.productoVincularId).subscribe({
        next: (pp) => {
          this.proveedorProductos.push(pp);
          this.productoId = pp.producto.productoId;
          this.onProductoChange();
          this.cerrarModalProducto();
          this.cdr.markForCheck();
        },
        error: (err) => {
          console.error('Error al vincular producto', err);
          this.errorModalProducto = err?.error?.message ?? 'No se pudo vincular el producto';
          this.guardandoProducto = false;
          this.cdr.markForCheck();
        }
      });
    } else {
      if (!this.formNuevoProducto.productoNombre.trim()) { this.errorModalProducto = 'El nombre del producto es obligatorio'; return; }
      if (!this.formNuevoProducto.tipoProductoId) { this.errorModalProducto = 'El tipo de producto es obligatorio'; return; }
      if (this.esActivoFijoModal && !this.formNuevoProducto.cuentaContableId) { this.errorModalProducto = 'Debe seleccionar una cuenta contable para Activo Fijo'; return; }
      if (!this.esActivoFijoModal && !this.formNuevoProducto.conceptoGastoId) { this.errorModalProducto = 'Debe seleccionar un concepto de gasto'; return; }
      this.guardandoProducto = true;
      this.errorModalProducto = '';
      this.productoService.createProducto(this.formNuevoProducto).pipe(
        switchMap(nuevoProducto =>
          this.proveedorService.vincularProducto(this.oc!.proveedor.proveedorId, nuevoProducto.productoId).pipe(
            map(pp => ({ pp, nuevoProducto }))
          )
        )
      ).subscribe({
        next: ({ pp, nuevoProducto }) => {
          this.todosProductos.push(nuevoProducto);
          this.proveedorProductos.push(pp);
          this.productoId = nuevoProducto.productoId;
          this.onProductoChange();
          this.cerrarModalProducto();
          this.cdr.markForCheck();
        },
        error: (err) => {
          console.error('Error al crear producto', err);
          this.errorModalProducto = err?.error?.message ?? 'No se pudo crear el producto';
          this.guardandoProducto = false;
          this.cdr.markForCheck();
        }
      });
    }
  }
}
