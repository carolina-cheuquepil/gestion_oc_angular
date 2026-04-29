import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Proveedor } from '../../models/proveedor';
import { ProveedorContacto } from '../../models/proveedor-contacto';
import { ProveedorService } from '../../services/proveedor-service';
import { ProveedorContactoService } from '../../services/proveedor-contacto-service';

@Component({
  selector: 'app-proveedor-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './proveedor-page.html',
  styleUrl: './proveedor-page.css',
})
export class ProveedorPage implements OnInit {

  proveedores: Proveedor[] = [];
  cargando = true;
  error = '';
  filtroRazonSocial = '';

  proveedorSeleccionado: Proveedor | null = null;
  contactos: ProveedorContacto[] = [];
  cargandoContactos = false;
  errorContactos = '';

  mostrarModalProveedor = false;
  proveedorEditandoId: number | null = null;
  guardandoProveedor = false;
  errorModalProveedor = '';
  formProveedor = {
    nombre: '',
    razonSocial: '',
    rutNumero: null as number | null,
    rutDv: '',
    activa: true,
  };

  mostrarModalContacto = false;
  contactoEditandoId: number | null = null;
  guardandoContacto = false;
  errorModalContacto = '';
  proveedorParaContacto: Proveedor | null = null;
  formContacto = {
    nombres: '',
    apellidos: '',
    email: '',
    celular: '',
    esPrincipal: false,
    activo: true,
  };

  constructor(
    private proveedorService: ProveedorService,
    private contactoService: ProveedorContactoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.listarProveedores();
  }

  listarProveedores(): void {
    this.proveedorService.getProveedores().subscribe({
      next: (data) => {
        this.proveedores = data;
        this.cargando = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error al obtener proveedores', err);
        this.error = 'No se pudieron cargar los proveedores';
        this.cargando = false;
        this.cdr.markForCheck();
      }
    });
  }

  get proveedoresFiltrados(): Proveedor[] {
    const texto = this.filtroRazonSocial.toLowerCase();
    return this.proveedores.filter(p =>
      p.razonSocial.toLowerCase().includes(texto) ||
      p.nombre.toLowerCase().includes(texto)
    );
  }

  rutFormateado(p: Proveedor): string {
    return `${p.rutNumero}-${p.rutDv}`;
  }

  // ── CONTACTOS ────────────────────────────────────────────────

  verContactos(proveedor: Proveedor): void {
    if (this.proveedorSeleccionado?.proveedorId === proveedor.proveedorId) {
      this.proveedorSeleccionado = null;
      this.contactos = [];
      return;
    }
    this.proveedorSeleccionado = proveedor;
    this.recargarContactos(proveedor.proveedorId);
  }

  recargarContactos(proveedorId: number): void {
    this.cargandoContactos = true;
    this.errorContactos = '';
    this.contactoService.getContactosPorProveedor(proveedorId).subscribe({
      next: (data) => {
        this.contactos = data;
        this.cargandoContactos = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error al obtener contactos', err);
        this.errorContactos = 'No se pudieron cargar los contactos';
        this.cargandoContactos = false;
        this.cdr.markForCheck();
      }
    });
  }

  // ── CRUD PROVEEDOR ───────────────────────────────────────────

  nuevoProveedor(): void {
    this.proveedorEditandoId = null;
    this.formProveedor = { nombre: '', razonSocial: '', rutNumero: null, rutDv: '', activa: true };
    this.errorModalProveedor = '';
    this.mostrarModalProveedor = true;
  }

  editarProveedor(p: Proveedor): void {
    this.proveedorEditandoId = p.proveedorId;
    this.formProveedor = {
      nombre: p.nombre,
      razonSocial: p.razonSocial,
      rutNumero: p.rutNumero,
      rutDv: p.rutDv,
      activa: p.activa,
    };
    this.errorModalProveedor = '';
    this.mostrarModalProveedor = true;
  }

  cerrarModalProveedor(): void {
    this.mostrarModalProveedor = false;
    this.proveedorEditandoId = null;
    this.errorModalProveedor = '';
  }

  guardarProveedor(): void {
    this.guardandoProveedor = true;
    this.errorModalProveedor = '';

    if (this.proveedorEditandoId) {
      this.proveedorService.updateProveedor(this.proveedorEditandoId, this.formProveedor).subscribe({
        next: (actualizado) => {
          const idx = this.proveedores.findIndex(p => p.proveedorId === this.proveedorEditandoId);
          if (idx !== -1) this.proveedores[idx] = actualizado;
          if (this.proveedorSeleccionado?.proveedorId === actualizado.proveedorId) {
            this.proveedorSeleccionado = actualizado;
          }
          this.guardandoProveedor = false;
          this.cerrarModalProveedor();
          this.cdr.markForCheck();
        },
        error: (err) => {
          console.error('Error al actualizar proveedor', err);
          this.errorModalProveedor = 'No se pudo guardar el proveedor.';
          this.guardandoProveedor = false;
          this.cdr.markForCheck();
        }
      });
    } else {
      this.proveedorService.createProveedor(this.formProveedor).subscribe({
        next: (creado) => {
          this.proveedores.push(creado);
          this.guardandoProveedor = false;
          this.cerrarModalProveedor();
          this.cdr.markForCheck();
        },
        error: (err) => {
          console.error('Error al crear proveedor', err);
          this.errorModalProveedor = 'No se pudo crear el proveedor.';
          this.guardandoProveedor = false;
          this.cdr.markForCheck();
        }
      });
    }
  }

  eliminarProveedor(p: Proveedor): void {
    if (!confirm(`¿Eliminar al proveedor "${p.razonSocial}"?`)) return;
    this.proveedorService.deleteProveedor(p.proveedorId).subscribe({
      next: () => {
        this.proveedores = this.proveedores.filter(x => x.proveedorId !== p.proveedorId);
        if (this.proveedorSeleccionado?.proveedorId === p.proveedorId) {
          this.proveedorSeleccionado = null;
          this.contactos = [];
        }
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error al eliminar proveedor', err);
        this.error = 'No se pudo eliminar el proveedor.';
        this.cdr.markForCheck();
      }
    });
  }

  // ── CRUD CONTACTO ────────────────────────────────────────────

  nuevoContacto(proveedor: Proveedor): void {
    this.proveedorParaContacto = proveedor;
    this.contactoEditandoId = null;
    this.formContacto = { nombres: '', apellidos: '', email: '', celular: '', esPrincipal: false, activo: true };
    this.errorModalContacto = '';
    this.mostrarModalContacto = true;
  }

  editarContacto(proveedor: Proveedor, pc: ProveedorContacto): void {
    this.proveedorParaContacto = proveedor;
    this.contactoEditandoId = pc.proveedorContactoId;
    this.formContacto = {
      nombres: pc.contacto.nombres,
      apellidos: pc.contacto.apellidos,
      email: pc.contacto.email ?? '',
      celular: pc.contacto.celular ?? '',
      esPrincipal: pc.esPrincipal,
      activo: pc.activo,
    };
    this.errorModalContacto = '';
    this.mostrarModalContacto = true;
  }

  cerrarModalContacto(): void {
    this.mostrarModalContacto = false;
    this.contactoEditandoId = null;
    this.proveedorParaContacto = null;
    this.errorModalContacto = '';
  }

  guardarContacto(): void {
    if (!this.proveedorParaContacto) return;
    this.guardandoContacto = true;
    this.errorModalContacto = '';
    const proveedorId = this.proveedorParaContacto.proveedorId;

    if (this.contactoEditandoId) {
      this.contactoService.updateContacto(proveedorId, this.contactoEditandoId, this.formContacto).subscribe({
        next: () => {
          this.guardandoContacto = false;
          this.cerrarModalContacto();
          this.recargarContactos(proveedorId);
        },
        error: (err) => {
          console.error('Error al actualizar contacto', err);
          this.errorModalContacto = 'No se pudo guardar el contacto.';
          this.guardandoContacto = false;
          this.cdr.markForCheck();
        }
      });
    } else {
      this.contactoService.createContacto(proveedorId, this.formContacto).subscribe({
        next: () => {
          this.guardandoContacto = false;
          this.cerrarModalContacto();
          this.recargarContactos(proveedorId);
        },
        error: (err) => {
          console.error('Error al crear contacto', err);
          this.errorModalContacto = 'No se pudo crear el contacto.';
          this.guardandoContacto = false;
          this.cdr.markForCheck();
        }
      });
    }
  }

  eliminarContacto(proveedor: Proveedor, pc: ProveedorContacto): void {
    const nombre = `${pc.contacto.nombres} ${pc.contacto.apellidos}`;
    if (!confirm(`¿Eliminar el contacto "${nombre}"?`)) return;
    this.contactoService.deleteContacto(proveedor.proveedorId, pc.proveedorContactoId).subscribe({
      next: () => this.recargarContactos(proveedor.proveedorId),
      error: (err) => {
        console.error('Error al eliminar contacto', err);
        this.errorContactos = 'No se pudo eliminar el contacto.';
        this.cdr.markForCheck();
      }
    });
  }
}
