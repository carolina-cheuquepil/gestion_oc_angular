import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Contacto } from '../../models/contacto';
import { ContactoService, ContactoFormData } from '../../services/contacto-service';

@Component({
  selector: 'app-contacto-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto-page.html',
  styleUrl: './contacto-page.css',
})
export class ContactoPage implements OnInit {

  contactos: Contacto[] = [];
  cargando = true;
  error = '';
  filtro = '';

  mostrarModal = false;
  contactoEditandoId: number | null = null;
  guardando = false;
  errorModal = '';
  form: ContactoFormData = { nombres: '', apellidos: '', email: '', celular: '' };

  constructor(private contactoService: ContactoService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {
    this.contactoService.getContactos().subscribe({
      next: (data) => {
        this.contactos = data;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error al obtener contactos', err);
        this.error = 'No se pudieron cargar los contactos';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  get contactosFiltrados(): Contacto[] {
    const t = this.filtro.toLowerCase();
    return this.contactos.filter(c =>
      c.nombres.toLowerCase().includes(t) ||
      c.apellidos.toLowerCase().includes(t) ||
      (c.email ?? '').toLowerCase().includes(t)
    );
  }

  nuevo(): void {
    this.contactoEditandoId = null;
    this.form = { nombres: '', apellidos: '', email: '', celular: '' };
    this.errorModal = '';
    this.mostrarModal = true;
  }

  editar(c: Contacto): void {
    this.contactoEditandoId = c.contactoId;
    this.form = { nombres: c.nombres, apellidos: c.apellidos, email: c.email ?? '', celular: c.celular ?? '' };
    this.errorModal = '';
    this.mostrarModal = true;
  }

  cerrarModal(): void {
    this.mostrarModal = false;
    this.contactoEditandoId = null;
    this.errorModal = '';
  }

  guardar(): void {
    this.guardando = true;
    this.errorModal = '';

    if (this.contactoEditandoId) {
      this.contactoService.updateContacto(this.contactoEditandoId, this.form).subscribe({
        next: (actualizado) => {
          const idx = this.contactos.findIndex(c => c.contactoId === this.contactoEditandoId);
          if (idx !== -1) this.contactos[idx] = actualizado;
          this.guardando = false;
          this.cerrarModal();
          this.cdr.markForCheck();
        },
        error: (err) => {
          console.error('Error al actualizar contacto', err);
          this.errorModal = 'No se pudo guardar el contacto.';
          this.guardando = false;
          this.cdr.markForCheck();
        }
      });
    } else {
      this.contactoService.createContacto(this.form).subscribe({
        next: (creado) => {
          this.contactos.push(creado);
          this.guardando = false;
          this.cerrarModal();
          this.cdr.markForCheck();
        },
        error: (err) => {
          console.error('Error al crear contacto', err);
          this.errorModal = 'No se pudo crear el contacto.';
          this.guardando = false;
          this.cdr.markForCheck();
        }
      });
    }
  }

  eliminar(c: Contacto): void {
    const nombre = `${c.nombres} ${c.apellidos}`;
    if (!confirm(`¿Eliminar el contacto "${nombre}"?`)) return;
    this.contactoService.deleteContacto(c.contactoId).subscribe({
      next: () => {
        this.contactos = this.contactos.filter(x => x.contactoId !== c.contactoId);
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error al eliminar contacto', err);
        this.error = 'No se pudo eliminar el contacto.';
        this.cdr.markForCheck();
      }
    });
  }
}
