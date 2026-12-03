export type TipoEvento = 'presentacion_plato' | 'concierto' | 'cata' | 'tematico' | 'otro';
export type EstadoEvento = 'programado' | 'en_curso' | 'finalizado' | 'cancelado';
export declare class Evento {
    id: number;
    titulo: string;
    descripcion: string | null;
    tipo: TipoEvento;
    fechaInicio: Date;
    fechaFin: Date | null;
    ubicacion: string | null;
    aforoMaximo: number | null;
    precioEntrada: number;
    publicado: boolean;
    estado: EstadoEvento;
    productId: number | null;
    createdAt: Date;
    updatedAt: Date;
}
