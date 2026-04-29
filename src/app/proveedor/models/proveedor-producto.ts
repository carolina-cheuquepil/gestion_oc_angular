import { Proveedor } from './proveedor';
import { Producto } from '../../producto/models/producto';

export interface ProveedorProducto {
    proveedorProductoId: number;
    proveedor: Proveedor;
    producto: Producto;
}
