import { Empresa } from './empresa';
import { Direccion } from './direccion';

export interface Sucursal {
    sucursalId: number;
    empresa: Empresa;
    codigoSucursal: string;
    nombre: string;
    activa: boolean;
    direccion: Direccion;
}
