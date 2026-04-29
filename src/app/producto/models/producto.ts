import { Marca } from './marca';
import { TipoProducto } from './tipo-producto';
import { Uom } from './uom';
import { CuentaContable } from '../../catalogo/models/cuenta-contable';
import { ConceptoGasto } from '../../catalogo/models/concepto-gasto';

export interface Producto {
    productoId: number;
    productoNombre: string;
    descripcion: string;
    sku: string;
    marca: Marca | null;
    tipoProducto: TipoProducto;
    uom: Uom | null;
    cuentaContable: CuentaContable | null;
    conceptoGasto: ConceptoGasto | null;
}
