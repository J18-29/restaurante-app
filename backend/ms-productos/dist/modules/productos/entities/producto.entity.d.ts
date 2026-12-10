import { CategoriaEntity } from '../../categorias/entities/categoria.entity';
export declare class ProductoEntity {
    id: number;
    nombre: string;
    descripcion?: string;
    precio: number;
    disponible: boolean;
    category_id?: number;
    categoria?: string;
    category?: CategoriaEntity;
}
