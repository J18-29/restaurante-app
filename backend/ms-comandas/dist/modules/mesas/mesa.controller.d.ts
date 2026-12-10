import { MesaService } from './mesa.service';
import { CrearMesaDto } from './dto/crear-mesa.dto';
import { ActualizarEstadoMesaDto } from './dto/actualizar-estado-mesa.dto';
export declare class MesaController {
    private readonly mesaService;
    constructor(mesaService: MesaService);
    crear(dto: CrearMesaDto): Promise<import("./entities/mesa.entity").MesaEntity>;
    listar(): Promise<import("./entities/mesa.entity").MesaEntity[]>;
    buscarPorId(id: number): Promise<import("./entities/mesa.entity").MesaEntity>;
    actualizarEstado(id: number, dto: ActualizarEstadoMesaDto): Promise<import("./entities/mesa.entity").MesaEntity>;
}
