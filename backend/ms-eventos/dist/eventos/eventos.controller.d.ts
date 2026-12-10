import { CreateEventoDto } from './dto/create-evento.dto';
import { TipoEvento } from './entities/evento.entity';
import { EventosService } from './eventos.service';
import { UpdateEventoEstadoDto } from './dto/update-evento-estado.dto';
export declare class EventosController {
    private readonly eventosService;
    constructor(eventosService: EventosService);
    create(dto: CreateEventoDto): Promise<import("./entities/evento.entity").Evento>;
    findAll(publicado?: string, tipo?: TipoEvento): Promise<import("./entities/evento.entity").Evento[]>;
    findOne(id: number): Promise<import("./entities/evento.entity").Evento>;
    updateEstado(id: number, dto: UpdateEventoEstadoDto): Promise<import("./entities/evento.entity").Evento>;
    remove(id: number): Promise<{
        deleted: boolean;
        id: number;
    }>;
}
