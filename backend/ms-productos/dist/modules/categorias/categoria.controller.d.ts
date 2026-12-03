import { CategoriaService } from './categoria.service';
import { CrearCategoriaDto } from './dto/crear-categoria.dto';
import { ActualizarCategoriaDto } from './dto/actualizar-categoria.dto';
export declare class CategoriaController {
    private readonly categoriaService;
    constructor(categoriaService: CategoriaService);
    crear(dto: CrearCategoriaDto): Promise<import("./entities/categoria.entity").CategoriaEntity>;
    listar(): Promise<import("./entities/categoria.entity").CategoriaEntity[]>;
    buscarPorId(id: number): Promise<import("./entities/categoria.entity").CategoriaEntity>;
    actualizar(id: number, dto: ActualizarCategoriaDto): Promise<import("./entities/categoria.entity").CategoriaEntity>;
}
