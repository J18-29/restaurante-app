import { Repository } from 'typeorm';
import { MesaEntity, EstadoMesa } from './entities/mesa.entity';
import { CrearMesaDto } from './dto/crear-mesa.dto';
export declare class MesaService {
    private readonly mesaRepository;
    constructor(mesaRepository: Repository<MesaEntity>);
    crear(dto: CrearMesaDto): Promise<MesaEntity>;
    listar(): Promise<MesaEntity[]>;
    buscarPorId(id: number): Promise<MesaEntity>;
    actualizarEstado(id: number, estado: EstadoMesa): Promise<MesaEntity>;
}
