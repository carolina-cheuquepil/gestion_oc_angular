import { Empresa } from '../../empresa/models/empresa';
import { Usuario } from '../../empresa/models/usuario';
import { Proveedor } from '../../proveedor/models/proveedor';
import { TipoOC } from '../../catalogo/models/tipo-oc';
import { CondicionCompra } from '../../catalogo/models/condicion-compra';
import { Moneda } from '../../catalogo/models/moneda';
import { CentroGestion } from '../../catalogo/models/centro-gestion';
import { EstadoOc } from '../../catalogo/models/estado-oc';
import { ProveedorContacto } from '../../proveedor/models/proveedor-contacto';

export interface OrdenCompra {
    ocId: number;
    empresa: Empresa;
    tipoOc: TipoOC;
    fechaEmision: string;
    usuarioSolicitante: Usuario;
    usuarioAprobador: Usuario | null;
    proveedor: Proveedor;
    proveedorContacto: ProveedorContacto | null;
    condicionCompra: CondicionCompra;
    moneda: Moneda;
    centroGestion: CentroGestion;
    estado: EstadoOc;
    observacion: string | null;
    subtotal: number;
    descuentoTotal: number;
    impuestoTotal: number;
    total: number;
    createdAt: string | null;
    updatedAt: string | null;
}
