import { OrdenCompraService } from './orden-compra.service';
import { CrearOrdenCompraDto } from './dto/crear-orden-compra.dto';
import { ActualizarOrdenCompraDto } from './dto/actualizar-orden-compra.dto';
export declare class OrdenCompraController {
    private readonly ordenCompraService;
    constructor(ordenCompraService: OrdenCompraService);
    crear(dto: CrearOrdenCompraDto): Promise<import("./entities/orden-compra.entity").OrdenCompraEntity>;
    listar(): Promise<import("./entities/orden-compra.entity").OrdenCompraEntity[]>;
    buscarPorId(id: number): Promise<import("./entities/orden-compra.entity").OrdenCompraEntity>;
    actualizar(id: number, dto: ActualizarOrdenCompraDto): Promise<import("./entities/orden-compra.entity").OrdenCompraEntity>;
    eliminar(id: number): Promise<{
        deleted: true;
        id: number;
    }>;
}
