import { EstadoEvento, TipoEvento } from '../entities/evento.entity';
export declare class CreateEventoDto {
    titulo: string;
    descripcion?: string;
    tipo?: TipoEvento;
    fechaInicio?: string;
    fechaFin?: string;
    ubicacion?: string;
    aforoMaximo?: number;
    precioEntrada?: number;
    publicado?: boolean;
    estado?: EstadoEvento;
    productId?: number;
}
