import { Repository } from 'typeorm';
import { OrdenCompraEntity } from './entities/orden-compra.entity';
import { ProveedorEntity } from '../proveedores/entities/proveedor.entity';
import { CrearOrdenCompraDto } from './dto/crear-orden-compra.dto';
import { ActualizarOrdenCompraDto } from './dto/actualizar-orden-compra.dto';
export declare class OrdenCompraService {
    private readonly ordenCompraRepository;
    private readonly proveedorRepository;
    constructor(ordenCompraRepository: Repository<OrdenCompraEntity>, proveedorRepository: Repository<ProveedorEntity>);
    crear(dto: CrearOrdenCompraDto): Promise<OrdenCompraEntity>;
    listar(): Promise<OrdenCompraEntity[]>;
    buscarPorId(id: number): Promise<OrdenCompraEntity>;
    actualizar(id: number, dto: ActualizarOrdenCompraDto): Promise<OrdenCompraEntity>;
    eliminar(id: number): Promise<{
        deleted: true;
        id: number;
    }>;
}
