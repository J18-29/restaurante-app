import { ProveedorEntity } from '../../proveedores/entities/proveedor.entity';
export type EstadoOrdenCompra = 'pendiente' | 'aprobada' | 'recibida' | 'cancelada';
export declare class OrdenCompraEntity {
    id: number;
    supplierId: number;
    proveedor: ProveedorEntity;
    descripcion: string | null;
    costo: number;
    estado: EstadoOrdenCompra;
}
