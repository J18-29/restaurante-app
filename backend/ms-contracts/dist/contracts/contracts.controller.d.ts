import { ContractsService } from './contracts.service';
import { CreateContractDto } from './dto/create-contract.dto';
import { UpdateContractEstadoDto } from './dto/update-contract-estado.dto';
import { EstadoContrato, TipoContrato } from './entities/contract.entity';
export declare class ContractsController {
    private readonly contractsService;
    constructor(contractsService: ContractsService);
    create(dto: CreateContractDto): Promise<import("./entities/contract.entity").Contract>;
    findAll(tipo?: TipoContrato, estado?: EstadoContrato): Promise<import("./entities/contract.entity").Contract[]>;
    checkServices(): Promise<import("./interfaces/contract-interfaces").MicroservicesHealthResponse>;
    getCoordination(id: number): Promise<import("./interfaces/contract-interfaces").CoordinationSummary>;
    findOne(id: number): Promise<import("./entities/contract.entity").Contract>;
    updateEstado(id: number, dto: UpdateContractEstadoDto): Promise<import("./entities/contract.entity").Contract>;
    remove(id: number): Promise<{
        deleted: boolean;
        id: number;
    }>;
}
