import { ProveedorService } from './proveedor.service';
import { CreateProveedorDto } from './dto/crear-proveedor.dto';
import { ActualizarProveedorDto } from './dto/actualizar-proveedor.dto';
export declare class ProveedorController {
    private readonly proveedorService;
    constructor(proveedorService: ProveedorService);
    crear(dto: CreateProveedorDto): Promise<import("./entities/proveedor.entity").ProveedorEntity>;
    listar(): Promise<import("./entities/proveedor.entity").ProveedorEntity[]>;
    buscarPorId(id: number): Promise<import("./entities/proveedor.entity").ProveedorEntity>;
    actualizar(id: number, dto: ActualizarProveedorDto): Promise<import("./entities/proveedor.entity").ProveedorEntity>;
    eliminar(id: number): Promise<void>;
}
