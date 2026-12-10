import { SeedService } from './seed.service';
export declare class SeedController {
    private readonly seedService;
    constructor(seedService: SeedService);
    ejecutarTodo(): Promise<{
        totalEnJson: number;
        insertados: number;
        omitidosPorExistir: number;
    }>;
    ejecutarEmpleados(): Promise<{
        totalEnJson: number;
        insertados: number;
        omitidosPorExistir: number;
    }>;
}
