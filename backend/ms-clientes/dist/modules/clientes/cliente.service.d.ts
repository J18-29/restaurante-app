import { Repository } from 'typeorm';
import { ClienteEntity } from './entities/cliente.entity';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
export declare class ClienteService {
    private readonly clienteRepo;
    constructor(clienteRepo: Repository<ClienteEntity>);
    findAll(): Promise<ClienteEntity[]>;
    findOne(id: number): Promise<ClienteEntity>;
    create(dto: CreateClienteDto): Promise<{
        mensaje: string;
        cliente: ClienteEntity;
    }>;
    update(id: number, dto: UpdateClienteDto): Promise<{
        mensaje: string;
        cliente: ClienteEntity;
    }>;
    remove(id: number): Promise<{
        mensaje: string;
    }>;
}
