export declare enum TipoContrato {
    PROVEEDOR = "proveedor",
    EMPLEADO = "empleado",
    EVENTO = "evento",
    SERVICIO_GLOBAL = "servicio_global"
}
export declare enum EstadoContrato {
    BORRADOR = "borrador",
    ACTIVO = "activo",
    PAUSADO = "pausado",
    FINALIZADO = "finalizado",
    CANCELADO = "cancelado"
}
export declare class Contract {
    id: number;
    titulo: string;
    descripcion?: string;
    tipo: TipoContrato;
    estado: EstadoContrato;
    fechaInicio: Date;
    fechaFin?: Date;
    importeTotal: number;
    empleadoId?: number;
    clienteId?: number;
    productoId?: number;
    comandaId?: number;
    compraId?: number;
    eventoId?: number;
    serviciosVinculados?: string[];
    createdAt: Date;
    updatedAt: Date;
}
