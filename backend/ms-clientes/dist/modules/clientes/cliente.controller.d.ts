import { ClienteService } from './cliente.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
export declare class ClienteController {
    private readonly clienteService;
    constructor(clienteService: ClienteService);
    findAll(): Promise<import("./entities/cliente.entity").ClienteEntity[]>;
    findOne(id: number): Promise<import("./entities/cliente.entity").ClienteEntity>;
    create(dto: CreateClienteDto): Promise<{
        mensaje: string;
        cliente: import("./entities/cliente.entity").ClienteEntity;
    }>;
    update(id: number, dto: UpdateClienteDto): Promise<{
        mensaje: string;
        cliente: import("./entities/cliente.entity").ClienteEntity;
    }>;
    remove(id: number): Promise<{
        mensaje: string;
    }>;
}
