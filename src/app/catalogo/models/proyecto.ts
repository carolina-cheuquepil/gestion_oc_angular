export interface Proyecto {
    proyectoId: number;
    proyectoNombre: string;
    fechaInicio: string | null;
    fechaTermino: string | null;
    activo: boolean;
    createdAt: string | null;
    updatedAt: string | null;
}
