import { Repository } from 'typeorm';
import { CategoriaEntity } from './entities/categoria.entity';
import { CrearCategoriaDto } from './dto/crear-categoria.dto';
import { ActualizarCategoriaDto } from './dto/actualizar-categoria.dto';
export declare class CategoriaService {
    private readonly categoriaRepository;
    constructor(categoriaRepository: Repository<CategoriaEntity>);
    crear(dto: CrearCategoriaDto): Promise<CategoriaEntity>;
    listar(): Promise<CategoriaEntity[]>;
    buscarPorId(id: number): Promise<CategoriaEntity>;
    actualizar(id: number, dto: ActualizarCategoriaDto): Promise<CategoriaEntity>;
}
