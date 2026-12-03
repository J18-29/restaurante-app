import { OrdenCompraEntity } from '../../ordenes-compra/entities/orden-compra.entity';
export declare class ProveedorEntity {
    id: number;
    nombre: string;
    contacto?: string | null;
    telefono?: string | null;
    email?: string | null;
    direccion?: string | null;
    cif?: string | null;
    notas?: string | null;
    activo: boolean;
    ordenesCompra: OrdenCompraEntity[];
}
