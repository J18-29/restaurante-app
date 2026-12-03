import { Repository } from 'typeorm';
import { CreateContractDto } from './dto/create-contract.dto';
import { UpdateContractEstadoDto } from './dto/update-contract-estado.dto';
import { Contract, EstadoContrato, TipoContrato } from './entities/contract.entity';
import { CoordinationSummary, MicroservicesHealthResponse } from './interfaces/contract-interfaces';
export declare class ContractsService {
    private readonly contractRepository;
    private readonly serviceUrls;
    constructor(contractRepository: Repository<Contract>);
    create(dto: CreateContractDto): Promise<Contract>;
    findAll(tipo?: TipoContrato, estado?: EstadoContrato): Promise<Contract[]>;
    findOne(id: number): Promise<Contract>;
    updateEstado(id: number, dto: UpdateContractEstadoDto): Promise<Contract>;
    remove(id: number): Promise<{
        deleted: boolean;
        id: number;
    }>;
    checkMicroservicesHealth(): Promise<MicroservicesHealthResponse>;
    getCoordinationSummary(id: number): Promise<CoordinationSummary>;
}
