import { ProductoService } from './producto.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
export declare class ProductoController {
    private readonly productoService;
    constructor(productoService: ProductoService);
    findAll(): Promise<import("./entities/producto.entity").ProductoEntity[]>;
    findOne(id: number): Promise<import("./entities/producto.entity").ProductoEntity>;
    create(dto: CreateProductoDto): Promise<{
        mensaje: string;
        producto: import("./entities/producto.entity").ProductoEntity;
    }>;
    update(id: number, dto: UpdateProductoDto): Promise<{
        mensaje: string;
        producto: import("./entities/producto.entity").ProductoEntity;
    }>;
    remove(id: number): Promise<{
        mensaje: string;
    }>;
    toggleDisponibilidad(id: number, disponible: boolean): Promise<{
        mensaje: string;
        producto: import("./entities/producto.entity").ProductoEntity;
    }>;
}
