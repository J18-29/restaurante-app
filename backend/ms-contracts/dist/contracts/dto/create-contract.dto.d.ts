import { EstadoContrato, TipoContrato } from '../entities/contract.entity';
export declare class CreateContractDto {
    titulo: string;
    descripcion?: string;
    tipo?: TipoContrato;
    estado?: EstadoContrato;
    fechaInicio: string;
    fechaFin?: string;
    importeTotal?: number;
    empleadoId?: number;
    clienteId?: number;
    productoId?: number;
    comandaId?: number;
    compraId?: number;
    eventoId?: number;
    serviciosVinculados?: string[];
}
