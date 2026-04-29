import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipoProducto } from '../../models/tipo-producto';
import { TipoProductoService } from '../../services/tipo-producto-service';

@Component({
  selector: 'app-tipo-producto-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './tipo-producto-page.html',
  styleUrl: './tipo-producto-page.css',
})
export class TipoProductoPage implements OnInit {

  tiposProducto: TipoProducto[] = [];
  cargando = true;
  error = '';
  filtro = '';

  constructor(private tipoProductoService: TipoProductoService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.listarTiposProducto();
  }

  listarTiposProducto(): void {
    this.tipoProductoService.getTiposProducto().subscribe({
      next: (data) => {
        this.tiposProducto = data;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error al obtener tipos de producto', err);
        this.error = 'No se pudieron cargar los tipos de producto';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  get tiposProductoFiltrados(): TipoProducto[] {
    const texto = this.filtro.toLowerCase();
    return this.tiposProducto.filter(t =>
      t.nombre.toLowerCase().includes(texto) ||
      t.codigo.toLowerCase().includes(texto)
    );
  }
}
