import { Request } from 'express';
export type TargetService = 'clientes' | 'empleados';
export declare class GatewayService {
    private readonly targets;
    forward(target: TargetService, subPath: string, req: Request): Promise<unknown>;
}
