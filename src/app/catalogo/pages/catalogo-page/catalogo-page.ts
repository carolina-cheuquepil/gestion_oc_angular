import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CentroGestion } from '../../models/centro-gestion';
import { CatalogoService } from '../../services/catalogo-service';

@Component({
  selector: 'app-catalogo-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './catalogo-page.html',
  styleUrl: './catalogo-page.css',
})
export class CatalogoPage implements OnInit {

  centrosGestion: CentroGestion[] = [];
  cargando = true;
  error = '';
  filtroNombre = '';

  constructor(private catalogoService: CatalogoService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.listarCentrosGestion();
  }

  listarCentrosGestion(): void {
    this.catalogoService.getCentrosGestion().subscribe({
      next: (data) => {
        this.centrosGestion = data;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error al obtener centros de gestión', err);
        this.error = 'No se pudieron cargar los centros de gestión';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  get centrosGestionFiltrados(): CentroGestion[] {
    return this.centrosGestion.filter(c =>
      c.nombre.toLowerCase().includes(this.filtroNombre.toLowerCase())
    );
  }
}
