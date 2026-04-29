import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CuentaContable } from '../../models/cuenta-contable';
import { CatalogoService } from '../../services/catalogo-service';

@Component({
  selector: 'app-cuenta-contable-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cuenta-contable-page.html',
  styleUrl: './cuenta-contable-page.css',
})
export class CuentaContablePage implements OnInit {

  cuentasContables: CuentaContable[] = [];
  cargando = true;
  error = '';
  filtro = '';

  constructor(private catalogoService: CatalogoService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.listarCuentasContables();
  }

  listarCuentasContables(): void {
    this.catalogoService.getCuentasContables().subscribe({
      next: (data) => {
        this.cuentasContables = data;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error al obtener cuentas contables', err);
        this.error = 'No se pudieron cargar las cuentas contables';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  get cuentasContablesFiltradas(): CuentaContable[] {
    const texto = this.filtro.toLowerCase();
    return this.cuentasContables.filter(c =>
      c.nombre.toLowerCase().includes(texto) ||
      c.codigo.toLowerCase().includes(texto) ||
      (c.tipo ?? '').toLowerCase().includes(texto)
    );
  }
}
