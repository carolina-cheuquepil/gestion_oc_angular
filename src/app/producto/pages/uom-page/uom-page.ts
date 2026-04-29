import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Uom } from '../../models/uom';
import { UomService } from '../../services/uom-service';

@Component({
  selector: 'app-uom-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './uom-page.html',
  styleUrl: './uom-page.css',
})
export class UomPage implements OnInit {

  uoms: Uom[] = [];
  cargando = true;
  error = '';
  filtro = '';

  constructor(private uomService: UomService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.listarUoms();
  }

  listarUoms(): void {
    this.uomService.getUoms().subscribe({
      next: (data) => {
        this.uoms = data;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error al obtener unidades de medida', err);
        this.error = 'No se pudieron cargar las unidades de medida';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  get uomsFiltrados(): Uom[] {
    const texto = this.filtro.toLowerCase();
    return this.uoms.filter(u =>
      u.nombre.toLowerCase().includes(texto) ||
      u.codigo.toLowerCase().includes(texto)
    );
  }
}
