import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { OrdenCompra } from '../../models/orden-compra';
import { OrdenCompraService } from '../../services/orden-compra-service';

@Component({
  selector: 'app-orden-compra-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './orden-compra-page.html',
  styleUrl: './orden-compra-page.css',
})
export class OrdenCompraPage implements OnInit {

  ordenesCompra: OrdenCompra[] = [];
  cargando = true;
  error = '';
  filtroNumeroOrden = '';

  ocAEliminar: OrdenCompra | null = null;
  eliminando = false;
  errorEliminar = '';

  constructor(private ordenCompraService: OrdenCompraService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.listarOrdenesCompra();
  }

  listarOrdenesCompra(): void {
    this.cargando = true;
    this.ordenCompraService.getOrdenesCompra().subscribe({
      next: (data) => {
        this.ordenesCompra = Array.isArray(data) ? data : [];
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error al obtener órdenes de compra', err);
        this.error = 'No se pudieron cargar las órdenes de compra';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  get ordenesCompraFiltradas(): OrdenCompra[] {
    if (!this.filtroNumeroOrden) return this.ordenesCompra;
    return this.ordenesCompra.filter(o =>
      o.ocId?.toString().includes(this.filtroNumeroOrden)
    );
  }

  confirmarEliminar(orden: OrdenCompra): void {
    this.ocAEliminar = orden;
    this.errorEliminar = '';
  }

  cancelarEliminar(): void {
    this.ocAEliminar = null;
    this.errorEliminar = '';
  }

  eliminar(): void {
    if (!this.ocAEliminar) return;
    this.eliminando = true;
    this.ordenCompraService.eliminarOrdenCompra(this.ocAEliminar.ocId).subscribe({
      next: () => {
        this.ordenesCompra = this.ordenesCompra.filter(o => o.ocId !== this.ocAEliminar!.ocId);
        this.ocAEliminar = null;
        this.eliminando = false;
      },
      error: (err) => {
        console.error('Error al eliminar OC', err);
        this.errorEliminar = 'No se pudo eliminar la orden de compra';
        this.eliminando = false;
      }
    });
  }
}
