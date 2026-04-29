export interface CrearOrdenCompraDto {
    empresa: { empresaId: number };
    tipoOc: { tipoOcId: number };
    fechaEmision: string;
    usuarioSolicitante: { usuarioId: number };
    proveedor: { proveedorId: number };
    proveedorContacto?: { proveedorContactoId: number };
    condicionCompra: { condicionCompraId: number };
    moneda: { monedaId: number };
    centroGestion: { centroGestionId: number };
    estado: { estadoOcId: number };
}
