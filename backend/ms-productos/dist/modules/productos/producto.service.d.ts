import { Repository } from 'typeorm';
import { ProductoEntity } from './entities/producto.entity';
import { CategoriaEntity } from '../categorias/entities/categoria.entity';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
export declare class ProductoService {
    private readonly productoRepo;
    private readonly categoriaRepo;
    constructor(productoRepo: Repository<ProductoEntity>, categoriaRepo: Repository<CategoriaEntity>);
    findAll(): Promise<ProductoEntity[]>;
    findOne(id: number): Promise<ProductoEntity>;
    private resolverCategoria;
    create(dto: CreateProductoDto): Promise<{
        mensaje: string;
        producto: ProductoEntity;
    }>;
    update(id: number, dto: UpdateProductoDto): Promise<{
        mensaje: string;
        producto: ProductoEntity;
    }>;
    remove(id: number): Promise<{
        mensaje: string;
    }>;
}
