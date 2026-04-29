export interface CrearOrdenCompraItemDto {
    nroLinea?: number;
    producto?: { productoId: number };
    descripcion: string;
    cantidad: number;
    precioUnitario: number;
    descuentoPorcentaje: number;
    afectaIva: boolean;
    ivaPorcentaje: number;
    cuentaContable?: { cuentaId: number };
    conceptoGasto?: { conceptoGastoId: number };
    proyecto?: { proyectoId: number };
    observacion?: string;
}
