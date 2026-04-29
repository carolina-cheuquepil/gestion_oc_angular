import { ConceptoGasto } from '../../catalogo/models/concepto-gasto';
import { CuentaContable } from '../../catalogo/models/cuenta-contable';
import { Proyecto } from '../../catalogo/models/proyecto';
import { Producto } from '../../producto/models/producto';

export interface OrdenCompraItem {
    ocItemId: number;
    nroLinea: number;
    producto: Producto | null;
    descripcion: string;
    cantidad: number;
    precioUnitario: number;
    descuentoPorcentaje: number;
    afectaIva: boolean;
    ivaPorcentaje: number;
    subtotalNeto: number;
    subtotalIva: number;
    subtotalTotal: number;
    proyecto: Proyecto | null;
    cuentaContable: CuentaContable | null;
    conceptoGasto: ConceptoGasto | null;
    observacion: string | null;
    creadoEn: string | null;
    actualizadoEn: string | null;
}
