import { ComandaService } from './comanda.service';
import { CrearComandaDto } from './dto/crear-comanda.dto';
import { CrearComandaItemDto } from './dto/crear-comanda-item.dto';
import { ActualizarEstadoComandaDto } from './dto/actualizar-estado-comanda.dto';
export declare class ComandaController {
    private readonly comandaService;
    constructor(comandaService: ComandaService);
    crear(dto: CrearComandaDto): Promise<import("./entities/comanda.entity").ComandaEntity>;
    listar(): Promise<import("./entities/comanda.entity").ComandaEntity[]>;
    buscarPorId(id: number): Promise<import("./entities/comanda.entity").ComandaEntity>;
    agregarItem(id: number, dto: CrearComandaItemDto): Promise<import("./entities/comanda.entity").ComandaEntity>;
    actualizarEstado(id: number, dto: ActualizarEstadoComandaDto): Promise<import("./entities/comanda.entity").ComandaEntity>;
}
