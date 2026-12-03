import { Repository } from 'typeorm';
import { ComandaEntity, EstadoComanda } from './entities/comanda.entity';
import { ComandaItemEntity } from './entities/comanda-item.entity';
import { MesaEntity } from '../mesas/entities/mesa.entity';
import { CrearComandaDto } from './dto/crear-comanda.dto';
import { CrearComandaItemDto } from './dto/crear-comanda-item.dto';
export declare class ComandaService {
    private readonly comandaRepository;
    private readonly comandaItemRepository;
    private readonly mesaRepository;
    constructor(comandaRepository: Repository<ComandaEntity>, comandaItemRepository: Repository<ComandaItemEntity>, mesaRepository: Repository<MesaEntity>);
    crear(dto: CrearComandaDto): Promise<ComandaEntity>;
    listar(): Promise<ComandaEntity[]>;
    buscarPorId(id: number): Promise<ComandaEntity>;
    agregarItem(orderId: number, dto: CrearComandaItemDto): Promise<ComandaEntity>;
    actualizarEstado(id: number, estado: EstadoComanda): Promise<ComandaEntity>;
}
