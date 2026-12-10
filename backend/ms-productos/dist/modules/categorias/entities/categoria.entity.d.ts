import { ProductoEntity } from '../../productos/entities/producto.entity';
export declare class CategoriaEntity {
    id: number;
    nombre: string;
    descripcion?: string | null;
    productos: ProductoEntity[];
}
