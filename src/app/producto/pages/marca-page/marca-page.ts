import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Marca } from '../../models/marca';
import { MarcaService } from '../../services/marca-service';

@Component({
  selector: 'app-marca-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './marca-page.html',
  styleUrl: './marca-page.css',
})
export class MarcaPage implements OnInit {

  marcas: Marca[] = [];
  cargando = true;
  error = '';
  filtro = '';

  constructor(private marcaService: MarcaService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.listarMarcas();
  }

  listarMarcas(): void {
    this.marcaService.getMarcas().subscribe({
      next: (data) => {
        this.marcas = data;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error al obtener marcas', err);
        this.error = 'No se pudieron cargar las marcas';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  get marcasFiltradas(): Marca[] {
    return this.marcas.filter(m =>
      m.marcaNombre.toLowerCase().includes(this.filtro.toLowerCase())
    );
  }
}
