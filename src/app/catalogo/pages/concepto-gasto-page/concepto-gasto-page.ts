import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConceptoGasto } from '../../models/concepto-gasto';
import { CatalogoService } from '../../services/catalogo-service';

@Component({
  selector: 'app-concepto-gasto-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './concepto-gasto-page.html',
  styleUrl: './concepto-gasto-page.css',
})
export class ConceptoGastoPage implements OnInit {

  conceptosGasto: ConceptoGasto[] = [];
  cargando = true;
  error = '';
  filtroNombre = '';

  constructor(private catalogoService: CatalogoService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.listarConceptosGasto();
  }

  listarConceptosGasto(): void {
    this.catalogoService.getConceptosGasto().subscribe({
      next: (data) => {
        this.conceptosGasto = data;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error al obtener conceptos de gasto', err);
        this.error = 'No se pudieron cargar los conceptos de gasto';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  get conceptosGastoFiltrados(): ConceptoGasto[] {
    return this.conceptosGasto.filter(c =>
      c.nombre.toLowerCase().includes(this.filtroNombre.toLowerCase()) ||
      c.codigo.toLowerCase().includes(this.filtroNombre.toLowerCase())
    );
  }
}
