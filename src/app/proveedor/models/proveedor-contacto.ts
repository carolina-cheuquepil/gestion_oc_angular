import { Proveedor } from './proveedor';
import { Contacto } from '../../catalogo/models/contacto';

export interface ProveedorContacto {
    proveedorContactoId: number;
    proveedor: Proveedor;
    contacto: Contacto;
    activo: boolean;
    esPrincipal: boolean;
}
