import { Repository } from 'typeorm';
import { ProveedorEntity } from './entities/proveedor.entity';
import { CreateProveedorDto } from './dto/crear-proveedor.dto';
import { ActualizarProveedorDto } from './dto/actualizar-proveedor.dto';
export declare class ProveedorService {
    private readonly proveedorRepository;
    constructor(proveedorRepository: Repository<ProveedorEntity>);
    crear(dto: CreateProveedorDto): Promise<ProveedorEntity>;
    listar(): Promise<ProveedorEntity[]>;
    buscarPorId(id: number): Promise<ProveedorEntity>;
    actualizar(id: number, dto: ActualizarProveedorDto): Promise<ProveedorEntity>;
    eliminar(id: number): Promise<void>;
}
