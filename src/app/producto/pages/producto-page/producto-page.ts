import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Producto } from '../../models/producto';
import { Marca } from '../../models/marca';
import { TipoProducto } from '../../models/tipo-producto';
import { Uom } from '../../models/uom';
import { CuentaContable } from '../../../catalogo/models/cuenta-contable';
import { ConceptoGasto } from '../../../catalogo/models/concepto-gasto';
import { ProductoService } from '../../services/producto-service';
import { MarcaService } from '../../services/marca-service';
import { TipoProductoService } from '../../services/tipo-producto-service';
import { UomService } from '../../services/uom-service';
import { CatalogoService } from '../../../catalogo/services/catalogo-service';

@Component({
  selector: 'app-producto-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './producto-page.html',
  styleUrl: './producto-page.css',
})
export class ProductoPage implements OnInit {

  productos: Producto[] = [];
  marcas: Marca[] = [];
  tiposProducto: TipoProducto[] = [];
  uoms: Uom[] = [];
  cuentasContables: CuentaContable[] = [];
  conceptosGasto: ConceptoGasto[] = [];

  cargando = true;
  error = '';
  filtro = '';

  mostrarModal = false;
  guardando = false;
  errorModal = '';
  productoEditandoId: number | null = null;

  formEditar = {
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
    private productoService: ProductoService,
    private marcaService: MarcaService,
    private tipoProductoService: TipoProductoService,
    private uomService: UomService,
    private catalogoService: CatalogoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.listarProductos();
    this.marcaService.getMarcas().subscribe(data => { this.marcas = data; this.cdr.markForCheck(); });
    this.tipoProductoService.getTiposProducto().subscribe(data => { this.tiposProducto = data; this.cdr.markForCheck(); });
    this.uomService.getUoms().subscribe(data => { this.uoms = data; this.cdr.markForCheck(); });
    this.catalogoService.getCuentasContables().subscribe(data => { this.cuentasContables = data; this.cdr.markForCheck(); });
    this.catalogoService.getConceptosGasto().subscribe(data => { this.conceptosGasto = data; this.cdr.markForCheck(); });
  }

  listarProductos(): void {
    this.productoService.getProductos().subscribe({
      next: (data) => {
        this.productos = data;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error al obtener productos', err);
        this.error = 'No se pudieron cargar los productos';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  get productosFiltrados(): Producto[] {
    const texto = this.filtro.toLowerCase();
    return this.productos.filter(p =>
      p.productoNombre.toLowerCase().includes(texto) ||
      p.sku.toLowerCase().includes(texto) ||
      (p.marca?.marcaNombre ?? '').toLowerCase().includes(texto)
    );
  }

  get formEsActivoFijo(): boolean {
    const tipo = this.tiposProducto.find(t => t.tipoProductoId === this.formEditar.tipoProductoId);
    return tipo?.nombre?.toLowerCase().includes('activo fijo') ?? false;
  }

  onTipoProductoChange(): void {
    this.formEditar.cuentaContableId = null;
    this.formEditar.conceptoGastoId = null;
  }

  nuevo(): void {
    this.productoEditandoId = null;
    this.formEditar = {
      productoNombre: '',
      descripcion: '',
      sku: '',
      tipoProductoId: null,
      marcaId: null,
      uomId: null,
      cuentaContableId: null,
      conceptoGastoId: null,
    };
    this.errorModal = '';
    this.mostrarModal = true;
  }

  editar(producto: Producto): void {
    this.productoEditandoId = producto.productoId;
    this.formEditar = {
      productoNombre: producto.productoNombre,
      descripcion: producto.descripcion,
      sku: producto.sku,
      tipoProductoId: producto.tipoProducto?.tipoProductoId ?? null,
      marcaId: producto.marca?.marcaId ?? null,
      uomId: producto.uom?.uomId ?? null,
      cuentaContableId: producto.cuentaContable?.cuentaId ?? null,
      conceptoGastoId: producto.conceptoGasto?.conceptoGastoId ?? null,
    };
    this.errorModal = '';
    this.mostrarModal = true;
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    this.productoEditandoId = null;
    this.errorModal = '';
  }

  guardarEdicion(): void {
    this.guardando = true;
    this.errorModal = '';

    if (this.productoEditandoId) {
      this.productoService.updateProducto(this.productoEditandoId, this.formEditar).subscribe({
        next: (actualizado) => {
          const idx = this.productos.findIndex(p => p.productoId === this.productoEditandoId);
          if (idx !== -1) this.productos[idx] = actualizado;
          this.guardando = false;
          this.cerrarModal();
          this.cdr.markForCheck();
        },
        error: (err) => {
          console.error('Error al actualizar producto', err);
          this.errorModal = 'No se pudo guardar el producto. Intenta nuevamente.';
          this.guardando = false;
          this.cdr.markForCheck();
        }
      });
    } else {
      this.productoService.createProducto(this.formEditar).subscribe({
        next: (creado) => {
          this.productos.push(creado);
          this.guardando = false;
          this.cerrarModal();
          this.cdr.markForCheck();
        },
        error: (err) => {
          console.error('Error al crear producto', err);
          this.errorModal = 'No se pudo crear el producto. Intenta nuevamente.';
          this.guardando = false;
          this.cdr.markForCheck();
        }
      });
    }
  }

  eliminar(id: number): void {
    if (!confirm('¿Estás seguro de que deseas eliminar este producto?')) return;
    this.productoService.deleteProducto(id).subscribe({
      next: () => {
        this.productos = this.productos.filter(p => p.productoId !== id);
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error al eliminar producto', err);
        this.error = 'No se pudo eliminar el producto';
        this.cdr.markForCheck();
      }
    });
  }
}
