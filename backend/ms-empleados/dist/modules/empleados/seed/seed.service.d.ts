import { Repository } from 'typeorm';
import { EmpleadoEntity } from '../entities/empleado.entity';
export declare class SeedService {
    private readonly empleadoRepository;
    constructor(empleadoRepository: Repository<EmpleadoEntity>);
    private leerEmpleadosJson;
    ejecutarSeedEmpleados(): Promise<{
        totalEnJson: number;
        insertados: number;
        omitidosPorExistir: number;
    }>;
}
