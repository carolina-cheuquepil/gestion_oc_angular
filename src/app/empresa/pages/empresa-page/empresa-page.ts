import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmpresaService } from '../../services/empresa-service';
import { Empresa } from '../../models/empresa';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-empresa-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './empresa-page.html',
  styleUrl: './empresa-page.css'
})

export class EmpresaPage implements OnInit {

  empresas: Empresa[] = [];
  cargando = true;
  error = '';

  constructor(private empresaService: EmpresaService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.listarEmpresas();
  }

  listarEmpresas(): void {
    this.empresaService.getEmpresas().subscribe({
      next: (data) => {
        this.empresas = data;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error al obtener empresas', err);
        this.error = 'No se pudieron cargar las empresas';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }
  
  filtroRazonSocial = '';
  
  get empresasFiltradas(): Empresa[] {
    return this.empresas.filter(empresa =>
      empresa.razonSocial.toLowerCase().includes(this.filtroRazonSocial.toLowerCase())
    );
  }
}