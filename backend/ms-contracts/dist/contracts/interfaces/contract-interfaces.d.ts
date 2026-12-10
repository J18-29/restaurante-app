import { Contract, EstadoContrato, TipoContrato } from '../entities/contract.entity';
export type ServiceHealthStatus = 'up' | 'down' | 'degraded';
export interface MicroserviceHealthItem {
    service: string;
    url?: string;
    reachable?: boolean;
    status: ServiceHealthStatus;
    httpStatus?: number;
    responseTimeMs?: number;
    error?: string;
    detail?: string;
}
export interface MicroservicesHealthResponse {
    checkedAt: string;
    pattern?: string;
    totalServices?: number;
    reachableCount?: number;
    services: MicroserviceHealthItem[];
}
export interface LinkedServiceSummary {
    service: string;
    referenceId?: number;
    status: 'linked' | 'not_linked' | 'unreachable';
    info?: Record<string, unknown>;
}
export interface CoordinationSummary {
    contractId: number;
    titulo: string;
    tipo: TipoContrato;
    estado: EstadoContrato;
    pattern?: string;
    serviciosVinculados: string[];
    linkedServices: LinkedServiceSummary[];
    contract?: Contract;
    microservices?: MicroservicesHealthResponse;
}
