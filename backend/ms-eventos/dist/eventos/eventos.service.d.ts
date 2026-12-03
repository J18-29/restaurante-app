import { Repository } from 'typeorm';
import { CreateEventoDto } from './dto/create-evento.dto';
import { EstadoEvento, Evento, TipoEvento } from './entities/evento.entity';
export declare class EventosService {
    private readonly eventoRepo;
    constructor(eventoRepo: Repository<Evento>);
    create(dto: CreateEventoDto): Promise<Evento>;
    findAll(filtros?: {
        publicado?: string;
        tipo?: TipoEvento;
    }): Promise<Evento[]>;
    findOne(id: number): Promise<Evento>;
    updateEstado(id: number, estado: EstadoEvento): Promise<Evento>;
    remove(id: number): Promise<{
        deleted: boolean;
        id: number;
    }>;
}
